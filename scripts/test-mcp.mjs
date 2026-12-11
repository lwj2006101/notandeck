import assert from 'node:assert/strict'
import { mkdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const tmpDir = path.join(rootDir, '.tmp-mcp-test')

async function run() {
  await mkdir(tmpDir, { recursive: true })

  const transport = new StdioClientTransport({
    command: 'node',
    args: [path.join(rootDir, 'mcp/dist/server.mjs')],
    cwd: rootDir,
  })

  const client = new Client(
    { name: 'layout-skeleton-hub-test', version: '1.0.0' },
    { capabilities: {} }
  )

  await client.connect(transport)

  try {
    // 1. Verify tools & resources
    const toolsRes = await client.listTools()
    const toolNames = toolsRes.tools.map((t) => t.name).sort()
    assert.deepEqual(toolNames, [
      'build_anti_pollution_prompt',
      'build_web_deeplink',
      'get_skeleton_detail',
      'recommend_skeletons',
      'render_skeleton_png',
      'search_skeletons',
      'wash_image_to_skeleton',
    ])

    const resourcesRes = await client.listResources()
    const resourceUris = resourcesRes.resources.map((r) => r.uri).sort()
    assert.deepEqual(resourceUris, ['skeleton://catalog', 'skeleton://guide/notan'])

    const catalogRead = await client.readResource({ uri: 'skeleton://catalog' })
    const catalogJson = JSON.parse(catalogRead.contents[0].text)
    assert.equal(catalogJson.count, 60)

    // 2. Test search_skeletons
    const searchRes = await client.callTool({
      name: 'search_skeletons',
      arguments: { aspectRatio: '3:4', motion: 'golden-ratio' },
    })
    const searchData = JSON.parse(searchRes.content[0].text)
    assert.equal(searchData.totalCatalog, 60)
    assert.equal(searchData.returned, 3)

    // 3. Test recommend_skeletons
    const recRes = await client.callTool({
      name: 'recommend_skeletons',
      arguments: { brief: '赛博朋克雨夜 9:16 电影竖版海报' },
    })
    const recData = JSON.parse(recRes.content[0].text)
    assert.equal(recData.recommendations.length, 4)
    assert.equal(recData.recommendations[0].aspectRatio, '9:16')

    // 4. Test render_skeleton_png (with invert + blur)
    const testPngPath = path.join(tmpDir, 'test-sk01.png')
    const renderRes = await client.callTool({
      name: 'render_skeleton_png',
      arguments: {
        idOrCode: '01',
        invert: true,
        blur: 28,
        outputPath: testPngPath,
      },
    })
    const renderMeta = JSON.parse(renderRes.content[0].text)
    assert.equal(renderMeta.width, 1920)
    assert.equal(renderMeta.height, 1080)
    assert.equal(renderMeta.artifactRole, 'intermediate_layout_reference_only')
    assert.match(renderMeta.nextStep, /image-generation|image-generator/i)
    assert.equal(renderRes.content[1].type, 'image')
    assert.equal(renderRes.content[1].mimeType, 'image/png')

    const pngBytes = await readFile(testPngPath)
    assert.deepEqual([...pngBytes.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47])
    const meta1 = await sharp(testPngPath).metadata()
    assert.equal(meta1.width, 1920)
    assert.equal(meta1.height, 1080)

    // 5. Test wash_image_to_skeleton
    const testWashedPath = path.join(tmpDir, 'test-washed.png')
    const washRes = await client.callTool({
      name: 'wash_image_to_skeleton',
      arguments: {
        inputPath: testPngPath,
        toneLevels: 4,
        detailErase: 16,
        outputPath: testWashedPath,
      },
    })
    const washMeta = JSON.parse(washRes.content[0].text)
    assert.equal(washMeta.width, 1400)
    assert.equal(washRes.content[1].type, 'image')
    const meta2 = await sharp(testWashedPath).metadata()
    assert.equal(meta2.width, 1400)

    // 6. Test build_anti_pollution_prompt
    const promptRes = await client.callTool({
      name: 'build_anti_pollution_prompt',
      arguments: {
        idOrCode: '08',
        subject: '极简玻璃香水瓶置于清晨光影石台',
        model: 'flux',
        language: 'zh',
      },
    })
    const promptData = JSON.parse(promptRes.content[0].text)
    assert.match(promptData.prompt, /极简玻璃香水瓶置于清晨光影石台/)
    assert.match(promptData.prompt, /禁止输出黑白灰/)

    // 7. Test build_web_deeplink
    const linkRes = await client.callTool({
      name: 'build_web_deeplink',
      arguments: {
        skeletonIdOrCode: '38',
        invert: true,
        blur: 30,
        model: 'flux',
      },
    })
    const linkData = JSON.parse(linkRes.content[0].text)
    assert.match(linkData.url, /\?skeleton=sk-34-09.*invert=1.*blur=30/)

    console.log(
      'ALL MCP INTEGRATION CHECKS PASSED (7 tools, 2 resources, 60 skeletons, Resvg 1920x1080 PNG, Sharp wash)'
    )
  } finally {
    await client.close()
    await rm(tmpDir, { recursive: true, force: true })
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})

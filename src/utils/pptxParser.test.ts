import test from 'node:test';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { parsePptxBuffer, parseXml } from './pptxParser';

const ONE_PIXEL_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2dIAAAAASUVORK5CYII=';

async function createSamplePersianPptx(): Promise<Uint8Array> {
  const zip = new JSZip();

  zip.file(
    'ppt/presentation.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
      <p:sldIdLst>
        <p:sldId id="256" r:id="rId1"/>
        <p:sldId id="257" r:id="rId2"/>
      </p:sldIdLst>
      <p:sldSz cx="12192000" cy="6858000"/>
    </p:presentation>`,
  );

  zip.file(
    'ppt/_rels/presentation.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
      <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
      <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide2.xml"/>
      <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
    </Relationships>`,
  );

  zip.file(
    'ppt/theme/theme1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
      <a:themeElements>
        <a:clrScheme name="Expo">
          <a:dk1><a:srgbClr val="0F172A"/></a:dk1>
          <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
          <a:accent1><a:srgbClr val="2563EB"/></a:accent1>
        </a:clrScheme>
      </a:themeElements>
    </a:theme>`,
  );

  // Slide 1: Dark gradient background, Persian RTL title + bulleted text
  zip.file(
    'ppt/slides/slide1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
      <p:cSld>
        <p:bg>
          <p:bgPr>
            <a:solidFill><a:srgbClr val="0B1324"/></a:solidFill>
          </p:bgPr>
        </p:bg>
        <p:spTree>
          <p:sp>
            <p:nvSpPr><p:cNvPr id="2" name="Title"/><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
            <p:spPr>
              <a:xfrm><a:off x="914400" y="685800"/><a:ext cx="10363200" cy="1371600"/></a:xfrm>
              <a:prstGeom prst="roundRect"/>
              <a:solidFill><a:schemeClr val="accent1"/></a:solidFill>
            </p:spPr>
            <p:txBody>
              <a:bodyPr anchor="ctr"/>
              <a:p>
                <a:pPr algn="ctr" rtl="1"/>
                <a:r>
                  <a:rPr sz="3600" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr>
                  <a:t>معماری شناختی ترکیبی</a:t>
                </a:r>
              </a:p>
            </p:txBody>
          </p:sp>
        </p:spTree>
      </p:cSld>
    </p:sld>`,
  );

  // Slide 2: Embedded PNG image + 2-column table
  zip.file('ppt/media/image1.png', ONE_PIXEL_PNG_BASE64, { base64: true });
  zip.file(
    'ppt/slides/_rels/slide2.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
      <Relationship Id="rIdImg1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image1.png"/>
    </Relationships>`,
  );
  zip.file(
    'ppt/slides/slide2.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
      <p:cSld>
        <p:spTree>
          <p:pic>
            <p:nvPicPr><p:cNvPr id="3" name="Diagram" descr="نمودار معماری"/></p:nvPicPr>
            <p:blipFill><a:blip r:embed="rIdImg1"/></p:blipFill>
            <p:spPr>
              <a:xfrm><a:off x="609600" y="685800"/><a:ext cx="4876800" cy="3429000"/></a:xfrm>
            </p:spPr>
          </p:pic>
          <p:graphicFrame>
            <p:xfrm><a:off x="6096000" y="685800"/><a:ext cx="5486400" cy="2743200"/></p:xfrm>
            <a:graphic>
              <a:graphicData>
                <a:tbl>
                  <a:tr>
                    <a:tc><a:txBody><a:p><a:r><a:t>لایه سیستم</a:t></a:r></a:p></a:txBody></a:tc>
                    <a:tc><a:txBody><a:p><a:r><a:t>وظیفه</a:t></a:r></a:p></a:txBody></a:tc>
                  </a:tr>
                </a:tbl>
              </a:graphicData>
            </a:graphic>
          </p:graphicFrame>
        </p:spTree>
      </p:cSld>
    </p:sld>`,
  );

  return zip.generateAsync({ type: 'uint8array' });
}

test('parseXml decodes entities, namespaces, and nested elements cleanly', () => {
  const doc = parseXml('<p:root attr="a &amp; b"><a:t>سلام &lt;دنیا&gt;</a:t></p:root>');
  assert.equal(doc.children[0].localName, 'root');
  assert.equal(doc.children[0].attrs.attr, 'a & b');
  assert.equal(doc.children[0].children[0].text, 'سلام <دنیا>');
});

test('parsePptxBuffer extracts slides, aspect ratio, Persian RTL text, theme colors, images, and tables', async () => {
  const buffer = await createSamplePersianPptx();
  const deck = await parsePptxBuffer(buffer);

  assert.equal(deck.slides.length, 2);
  assert.ok(Math.abs(deck.aspectRatio - 16 / 9) < 0.01);

  const slide1 = deck.slides[0];
  assert.equal(slide1.background.color, '#0b1324');
  assert.equal(slide1.elements.length, 1);
  assert.equal(slide1.elements[0].kind, 'shape');
  if (slide1.elements[0].kind === 'shape') {
    assert.equal(slide1.elements[0].geom, 'roundRect');
    assert.equal(slide1.elements[0].fill, '#2563eb');
    assert.equal(slide1.elements[0].paragraphs[0].rtl, true);
    assert.equal(slide1.elements[0].paragraphs[0].align, 'center');
    assert.equal(slide1.elements[0].paragraphs[0].runs[0].text, 'معماری شناختی ترکیبی');
  }

  const slide2 = deck.slides[1];
  assert.equal(slide2.elements.length, 2);
  assert.equal(slide2.elements[0].kind, 'image');
  if (slide2.elements[0].kind === 'image') {
    assert.equal(slide2.elements[0].alt, 'نمودار معماری');
    assert.ok(
      slide2.elements[0].src.startsWith('data:image/png;base64,') ||
        slide2.elements[0].src.startsWith('blob:'),
    );
  }
  assert.equal(slide2.elements[1].kind, 'table');
  if (slide2.elements[1].kind === 'table') {
    assert.equal(slide2.elements[1].rows.length, 1);
    assert.equal(slide2.elements[1].rows[0].cells.length, 2);
    assert.equal(
      slide2.elements[1].rows[0].cells[0].paragraphs[0].runs[0].text,
      'لایه سیستم',
    );
  }
});

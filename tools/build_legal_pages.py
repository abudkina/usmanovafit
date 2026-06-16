import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXTRACTED = ROOT / 'pages' / '_extracted'

FOOTER = '''
  <div class="footer-wrap">
    <footer class="footer">
      <div class="company-info">
        <p><strong>©️ ООО «Онлайн Фитнес», 2020 — 2026.</strong></p>
        <p>ИНН 7734434533<br>КПП 773401001<br>ОГРН 1207700175209<br><br>г.Москва, ул.Щукинская, д.2, этаж/офис цокольный/32</p>
      </div>
      <div class="police">
        <a href="cms/system/contact.html">Служба заботы</a><br>
        <a href="oferta_fitnes.html">Оферта</a><br>
        <a href="protection_fitnes.html" target="_blank" rel="noreferrer">Политика конфиденциальности</a><br>
        <a href="personaldata.html" target="_blank" rel="noreferrer">Согласие на обработку персональных данных</a>
      </div>
      <div class="social-links social-links--footer">
        <a href="https://vk.ru/usmanovateam" target="_blank" rel="noreferrer"><img src="https://fs.getcourse.ru/fileservice/file/download/a/656842/sc/200/h/c25f8ab693de5b24cfd8c069917051b5.svg" alt="VK" width="32" height="32"></a>
        <a href="https://t.me/UsmanovaSport_bot" target="_blank" rel="noreferrer"><img src="https://fs.getcourse.ru/fileservice/file/download/a/656842/sc/91/h/8fec80b0270502eee473a97d551b0561.svg" alt="Telegram" width="32" height="32"></a>
        <a href="https://max.ru/id7734434533_1_bot" target="_blank" rel="noreferrer"><img src="https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/140/h/2e4566e258654949d8dff68c39757fcb.png" alt="MAX" width="32" height="32"></a>
      </div>
    </footer>
  </div>
'''

FOOTER_ROOT = FOOTER

FOOTER_CONTACT = FOOTER.replace(
    'href="cms/system/contact.html"', 'href="contact.html"'
).replace('href="oferta_fitnes.html"', 'href="../../oferta_fitnes.html"').replace(
    'href="protection_fitnes.html"', 'href="../../protection_fitnes.html"'
).replace('href="personaldata.html"', 'href="../../personaldata.html"')

COOKIE = '''
  <div class="cookie-banner" id="cookieBanner" hidden>
    <p>Мы используем cookie-файлы. Это нужно для лучшей работы сайта. Продолжая пользоваться сайтом, вы соглашаетесь с этим.</p>
    <button type="button" class="btn btn--sm cookie-ok" id="cookieOk" onclick="acceptCookies()">Ok</button>
  </div>
  <script src="{prefix}js/cookie.js"></script>
'''


def extract_header_info(html, title):
    m = re.search(
        r'class="(f-header f-header-\d+)"[^>]*>(.*?)</div>\s*<div class="add-redesign',
        html,
        re.S,
    )
    if m:
        return m.group(1), m.group(2).strip()
    return 'f-header f-header-26', f'<p>{title}</p>'


def extract_subheaders(html):
    return re.findall(
        r'class="f-subheader[^"]*"[^>]*>(.*?)</div>\s*<div class="add-redesign',
        html,
        re.S,
    )


def extract_texts(html):
    return re.findall(
        r'class="text-normal f-text"[^>]*>(.*?)</div>\s*<div class="add-redesign',
        html,
        re.S,
    )


def normalize_header_html(html):
    html = re.sub(r'>\s+<', '><', html.strip())
    html = re.sub(r'<p>\s*</p>', '', html)
    return html


def build_sections_html(subheaders, texts):
    if subheaders and len(subheaders) == len(texts):
        parts = []
        for subheader, text in zip(subheaders, texts):
            parts.append(
                f'''            <div class="legal-section-block">
              <div class="f-subheader f-subheader-sm f-text-transform-uppercase">{subheader.strip()}</div>
              <div class="f-text text-normal">{text.strip()}</div>
            </div>'''
            )
        return '\n'.join(parts)
    return build_text_blocks_html(texts)


def build_text_blocks_html(texts):
    parts = []
    for text in texts:
        parts.append(
            f'''            <div class="legal-text-block">
              <div class="f-text text-normal">{text.strip()}</div>
            </div>'''
        )
    return '\n'.join(parts)


def build_body_html(header_class, header_html, subheaders, texts, header_center):
    header_html = normalize_header_html(header_html)
    align = 'text-center' if header_center else 'text-left'

    if subheaders and len(subheaders) == len(texts):
        sections_html = build_sections_html(subheaders, texts)
        return 'legal-page--oferta', f'''    <section class="legal-section">
      <div class="container">
        <div class="row">
          <div class="legal-col block-box text-left">
            <div class="{header_class} legal-title {align}">{header_html}</div>
{sections_html}
          </div>
        </div>
      </div>
    </section>'''

    if len(texts) == 1:
        return 'legal-page--compact', f'''    <section class="legal-section">
      <div class="container">
        <div class="row">
          <div class="legal-header-col block-box {align}">
            <div class="{header_class} legal-title">{header_html}</div>
          </div>
        </div>
        <div class="row">
          <div class="legal-body-col block-box text-left">
            <div class="f-text text-normal">{texts[0].strip()}</div>
          </div>
        </div>
      </div>
    </section>'''

    blocks_html = build_text_blocks_html(texts)
    return 'legal-page--standard', f'''    <section class="legal-section legal-section--head">
      <div class="container">
        <div class="row">
          <div class="legal-header-col block-box {align}">
            <div class="{header_class} legal-title">{header_html}</div>
          </div>
        </div>
      </div>
    </section>
    <section class="legal-section legal-section--body">
      <div class="container">
        <div class="row">
          <div class="legal-body-col block-box text-left">
{blocks_html}
          </div>
        </div>
      </div>
    </section>'''


def page_shell(title, body, prefix='', footer=FOOTER_ROOT, page_class='legal-page'):
    return f'''<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <link rel="stylesheet" href="{prefix}css/grid.css">
  <link rel="stylesheet" href="{prefix}css/style.css">
  <link rel="stylesheet" href="{prefix}css/legal.css">
  <link rel="icon" href="https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/240/h/fb783df3c47bb9bdf8432ac158d24131.png">
</head>
<body class="{page_class}">
  <main class="legal-main">
{body}
  </main>
{footer}
{COOKIE.format(prefix=prefix)}
</body>
</html>
'''


def build_text_page(name, title, header_center=True):
    html = (EXTRACTED / f'{name}.html').read_text(encoding='utf-8')
    header_class, header_html = extract_header_info(html, title)
    subheaders = extract_subheaders(html)
    texts = extract_texts(html)
    page_class, body = build_body_html(header_class, header_html, subheaders, texts, header_center)
    out = page_shell(title, body, footer='', page_class=f'legal-page {page_class}')
    (ROOT / f'{name}.html').write_text(out, encoding='utf-8')
    print('built', name)


def build_contact():
    body = '''    <section class="contact-page section">
      <div class="container main-page-container">
        <div class="logo gc-account-logo gc-account-logo-layout-default">
          <a href="../../index.html" class="logo-link">
            <img src="https://fs-thb03.getcourse.ru/fileservice/file/thumbnail/h/215e0d34974329c1d0d8e8963794adc6.jpg/s/x50/a/934144/sc/63" alt="Катя Усманова">
          </a>
        </div>
        <form class="contact-form standard-form container-center" id="contactForm" novalidate>
          <div class="contact-form__before" id="contactBefore">
            <h2 class="contact-form__title">Обратная связь</h2>
            <div class="form-field form-field-email custom-field required">
              <label class="field-label"><span class="label-value">Ваш эл. адрес</span><span class="required-sign">*</span></label>
              <div class="field-input-block">
                <input type="email" class="form-control form-field-email" name="email" placeholder="Введите эл. адрес, на который мы пришлем ответ" required>
              </div>
            </div>
            <div class="form-field form-field-full_name custom-field">
              <label class="field-label"><span class="label-value">Ваше имя</span></label>
              <div class="field-input-block">
                <input type="text" class="form-control form-field-full_name" name="full_name" placeholder="Введите ваше имя">
              </div>
            </div>
            <div class="form-field form-field-text custom-field required">
              <label class="field-label"><span class="label-value">Текст сообщения</span><span class="required-sign">*</span></label>
              <div class="field-input-block">
                <textarea class="form-control form-field-text contact-textarea" name="text" rows="7" placeholder="Оставьте свое сообщение для администрации" required></textarea>
              </div>
            </div>
            <div class="form-buttons">
              <button type="submit" class="btn btn-success btn--contact">Отправить сообщение</button>
            </div>
            <div class="global-confirm-checkbox-block confirm-mailing-checkbox">
              <label>
                <input type="checkbox" checked name="confirmMailingCheckbox">
                <span class="checkbox-text">Я согласен на получение информационных и маркетинговых рассылок (вы в любой момент можете отказаться от получения писем в личном кабинете)</span>
              </label>
            </div>
          </div>
          <div class="contact-form__after" id="contactAfter" hidden>
            <h2 class="contact-form__title">Спасибо</h2>
            <p class="contact-form__thanks">Ваше сообщение отправлено</p>
          </div>
        </form>
      </div>
    </section>'''
    out_dir = ROOT / 'cms' / 'system'
    out_dir.mkdir(parents=True, exist_ok=True)
    footer = FOOTER_CONTACT
    page = page_shell('Обратная связь', body, prefix='../../', footer=footer)
    page = page.replace(
        '</body>',
        '  <script src="../../js/contact.js"></script>\n</body>'
    )
    (out_dir / 'contact.html').write_text(page, encoding='utf-8')
    print('built contact')


if __name__ == '__main__':
    build_text_page('personaldata', 'Согласие на обработку персональных данных')
    build_text_page('protection_fitnes', 'Политика защиты персональной информации')
    build_text_page('oferta_fitnes', 'Договор публичной оферты', header_center=True)
    build_contact()

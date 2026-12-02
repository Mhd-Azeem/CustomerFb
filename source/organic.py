"""Organic growth: useful information pages and sitemap checks, no invented vacancies."""
from html import escape
from pathlib import Path
import json
import xml.etree.ElementTree as ET

GUIDES = {
    'en': ('Oman housemaid jobs: application and contract guide', 'How to enquire about domestic work in Oman, check the licensed agency, confirm pay and prepare documents.'),
    'ta': ('ஓமான் வீட்டுப் பணிப்பெண் வேலை: விண்ணப்ப வழிகாட்டி', 'ஓமான் வேலை வாய்ப்பு, உரிமம் பெற்ற முகவர், சம்பளம் மற்றும் ஆவணங்கள் பற்றிய தகவல்.'),
    'si': ('ඕමානයේ ගෘහ සේවිකා රැකියා: අයදුම් මාර්ගෝපදේශය', 'රැකියා විමසීම්, බලපත්‍රලාභී නියෝජිතයා, වැටුප් සහ ලේඛන පිළිබඳ තොරතුරු.'),
    'ne': ('ओमानमा घरेलु काम: आवेदन मार्गदर्शन', 'कामको उपलब्धता, इजाजतप्राप्त एजेन्सी, तलब र कागजातबारे जानकारी।'),
    'hi': ('ओमान में घरेलू सहायिका का काम: आवेदन मार्गदर्शिका', 'काम की उपलब्धता, लाइसेंस प्राप्त एजेंसी, वेतन और दस्तावेजों की जानकारी।'),
    'ml': ('ഒമാനിലെ വീട്ടുജോലി: അപേക്ഷാ മാർഗ്ഗനിർദ്ദേശം', 'ജോലി ലഭ്യത, ലൈസൻസുള്ള ഏജൻസി, ശമ്പളം, രേഖകൾ എന്നിവയെക്കുറിച്ചുള്ള വിവരങ്ങൾ.')
}

def publish(root, config, Page, languages, route, write):
    origin = config['website']
    ns = 'http://www.sitemaps.org/schemas/sitemap/0.9'
    xn = 'http://www.w3.org/1999/xhtml'
    tree = ET.parse(root / 'sitemap.xml')
    for lang in languages:
        page = Page(lang, 'jobs')
        title, description = GUIDES[lang]
        # Improve the existing jobs page rather than creating competing thin pages.
        path = root / lang / 'jobs' / 'index.html'
        html = path.read_text(encoding='utf-8')
        old_title = page.t['jobs'] + ' | GulfPath Overseas'
        old_desc = page.t['eligText']
        new_title = title + ' | GulfPath Overseas'
        html = html.replace(escape(old_title), escape(new_title)).replace(escape(old_desc, quote=True), escape(description, quote=True))
        # Replace the complete JSON-LD separately to preserve valid JSON escaping.
        import re
        def schema(m):
            data = json.loads(m.group(1))
            for node in data['@graph']:
                if node.get('@type') == 'WebPage':
                    node['name'], node['description'] = new_title, description
                if node.get('@type') == 'BreadcrumbList':
                    node['itemListElement'][-1]['name'] = title
            return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace('<', '\\u003c') + '</script>'
        html = re.sub(r'<script type="application/ld\+json">(.*?)</script>', schema, html, flags=re.S)
        path.write_text(html, encoding='utf-8')
    # Verify the existing sitemap has real pages and reciprocal language links.
    for entry in tree.getroot():
        loc = entry.findtext('{'+ns+'}loc')
        assert loc.startswith(origin + '/'), loc
        target = root / loc[len(origin):].strip('/') / 'index.html'
        assert target.is_file(), loc
        content = target.read_text(encoding='utf-8')
        assert 'rel="canonical" href="' + loc + '"' in content, loc
        assert len(entry.findall('{'+xn+'}link')) == len(languages)+1, loc
        assert '<h1>' in content, loc
        assert '"@type": "JobPosting"' not in content, 'JobPosting requires a verified dedicated vacancy'
    print('Organic SEO checks passed:', len(tree.getroot()), 'canonical pages')

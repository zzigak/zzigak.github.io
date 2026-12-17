# Exact document-region exports. Run with uv run --no-project --with pymupdf.
from pathlib import Path
import pymupdf as fitz,json
root=Path(__file__).resolve().parents[1]
source=Path.home()/'Desktop/posters/NeurIPS 2026 Librarian print/Librarian poster 21 - Slide 4 - poster blue - open plots.pdf'
(root/'image/publications').mkdir(parents=True,exist_ok=True)
doc=fitz.open(source)
# Render authentic poster diagram regions into separately composed canvases.
input_box=fitz.Rect(70,510,680,980)
output_box=fitz.Rect(2948,510,3544,995)
square=fitz.open();page=square.new_page(width=600,height=600)
page.show_pdf_page(fitz.Rect(22,34,578,566),doc,0,clip=output_box,keep_proportion=True)
page.get_pixmap(alpha=False).save(str(root/'image/publications/librarian-square.png'))
wide=fitz.open();page=wide.new_page(width=960,height=540)
page.insert_text((30,62),'Duplicated code',fontname='helv',fontsize=28,color=(.13,.13,.13))
page.insert_text((531,62),'Shared library',fontname='helv',fontsize=28,color=(.13,.13,.13))
page.show_pdf_page(fitz.Rect(24,100,413,495),doc,0,clip=input_box,keep_proportion=True)
page.show_pdf_page(fitz.Rect(525,95,936,500),doc,0,clip=output_box,keep_proportion=True)
page.draw_line((437,290),(495,290),width=4,color=(.12,.12,.12))
page.draw_polyline([(483,279),(496,290),(483,301)],color=(.12,.12,.12),width=4)
page.get_pixmap(alpha=False).save(str(root/'image/publications/librarian-wide.png'))
manifest=root/'image/publications/sources.json'
previous=json.loads(manifest.read_text()) if manifest.exists() else {}
previous.update({'librarian':{'poster':str(source),'page':1,'inputRect':list(input_box),'libraryRect':list(output_box),'treatment':'Exact PDF region rendering; wide composes the before and after diagram regions.'},'4dcodebench':{'wide':'https://4dcodebench.com/logos/bunny/logo_a.png','paperReviewed':'https://arxiv.org/pdf/2610.03715'}})
manifest.write_text(json.dumps(previous,indent=2)+'\n')

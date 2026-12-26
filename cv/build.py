from pathlib import Path
here=Path(__file__).resolve().parent
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
for k,p in [('dm','dm-sans/DMSans_400Regular'),('bold','dm-sans/DMSans_700Bold'),('heading','playfair-display/PlayfairDisplay_700Bold')]:
 fm.registerFont(TTFont(k,str(here/'fonts'/(Path(p).name+'.ttf'))))
navy='#102441';body='#324660';ochre='#975208';gold='#ffbc52'
def txt(x,y,t,f='dm',size=11,col=body,align=False):
 c.setFillColor(HexColor(col));c.setFont(f,size)
 (c.drawRightString if align else c.drawString)(x,H-y,t)
def block(y,tag):
 c.setStrokeColor(HexColor('#becad5'));c.line(48,H-y+5,W-48,H-y+5)
 c.setFillColorRGB(1,1,1);c.rect(48,H-y,12+fm.stringWidth(tag,'bold',10),12,fill=1,stroke=0)
 txt(48,y,tag,'bold',10,ochre)
def item(y,title,date,lines):
 txt(48,y,title,'bold',13,navy);txt(W-48,y,date,'bold',10,body,True)
 for i,line in enumerate(lines):
  assert fm.stringWidth(line,'dm',11.3)<W-96,(line,fm.stringWidth(line,'dm',11.3))
  txt(48,y+19+i*16,line,'dm',11.3)
W,H=A4
c=Canvas(str(here.parent/'public'/'Bipin-Tharu-CV.pdf'),pagesize=A4);c.setTitle('Bipin Tharu | Curriculum vitae');c.setAuthor('Bipin Tharu')
txt(48,70,'Bipin Tharu','heading',36,navy);txt(W-48,66,'Kathmandu, Nepal','dm',11,body,True)
txt(48,98,'Computer engineering student | Content strategist, scriptwriter and video editor','bold',12,navy)
for x,t,link in [(48,'LinkedIn','https://www.linkedin.com/in/bipin-tharu-938b28360/'),(122,'GitHub','https://github.com/Tharu-96'),(183,'Portfolio','https://bipin-kathmandu-studio-bt27.pcampus-5578.chatgpt.site/'),(250,'bipintharu53@gmail.com','mailto:bipintharu53@gmail.com')]:
 txt(x,122,t,'bold',11,ochre)
 w=fm.stringWidth(t,'bold',11);c.setStrokeColor(HexColor(ochre));c.line(x,H-125,x+w,H-125)
 c.linkURL(link,(x,H-128,x+w,H-108),relative=0)
block(164,'EXPERIENCE')
item(194,'Web Developer and Strategist, DigititUp Agency','Nov 2025 – Present',['I work with small businesses to understand their customers’ needs, develop practical','solutions and plan content that answers their questions.'])
item(267,'Social Media Manager, DigititUp Agency','Jan 2025 – Present',['I plan social media posts for small businesses. I turn ideas into short videos and choose','the images and words that make the message clear.'])
block(352,'SELECTED PROJECTS')
item(383,'Sajilo Yatra','Flutter, FastAPI, PostgreSQL',['A trip planner that shows nearby stops on a map, suggests routes and calculates the fare','from the distance travelled. Riders can save places they visit often.'])
item(455,'Library Management','Django, Python, PostgreSQL',['A catalogue and lending system that tracks books and loans. The available count changes','whenever a student borrows or returns a copy.'])
item(527,'Rozgar','React, FastAPI, WebSockets',['A job platform where applicants can use a profile to apply and employers can review each','application. A chat feature lets both sides ask follow-up questions.'])
block(613,'EDUCATION')
item(645,'Bachelor’s degree in Computer Engineering','2024 – 2027 (expected)',['Institute of Engineering, Thapathali Campus, Tribhuvan University'])
block(718,'SKILLS')
txt(48,751,'Development','bold',11,navy);txt(151,751,'React, TypeScript, Flutter, Python, Django, FastAPI, SQL')
txt(48,776,'Creative work','bold',11,navy);txt(151,776,'Content strategy, scriptwriting, video editing, social media management')
c.save()

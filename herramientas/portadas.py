# Imagen que aparece al compartir cada página (fuente/img/compartir/*.jpg, 1200×630). Necesita public/ armado. Uso: python3 herramientas/portadas.py
import asyncio, http.server, threading, io, os
from playwright.async_api import async_playwright
from PIL import Image
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='public',**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8128),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
T=[('rotulos-para-cuadernos','Rótulos para cuadernos y carpetas',['rotulos-para-cuadernos-capibara','rotulos-para-cuadernos-dinosaurio']),
('caratulas-para-carpetas','Carátulas para carpetas, por materia',['caratula-de-lengua','caratula-de-matematica']),
('horario-escolar-para-imprimir','Horario escolar para completar',['horario-escolar-unicornio','horario-escolar-dinosaurio']),
('abecedario-para-imprimir','Abecedario en imprenta y cursiva',['abecedario-en-cursiva','cursiva-para-practicar']),
('etiquetas-para-lapices-y-utiles','Etiquetas para lápices y útiles',['etiquetas-para-lapices']),
('dibujos','16 dibujos para sus etiquetas escolares',['dibujos/etiquetas-escolares-capibara','dibujos/etiquetas-escolares-tiburon','dibujos/etiquetas-escolares-unicornio'])]
async def main():
    os.makedirs('fuente/img/compartir',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=await b.new_page(viewport={'width':1200,'height':630})
        for n,t,im in T:
            await pg.goto('http://127.0.0.1:8128/contacto/')
            if n=='dibujos': h=''.join(f'<div style="background:#fff;border-radius:14px;padding:12px;margin-bottom:18px;transform:rotate({[-2,1.5,-1][i]}deg)"><img src="/img/{x}.webp" style="width:100%;display:block"></div>' for i,x in enumerate(im)); caja='right:60px;top:-26px;width:430px'
            elif n.startswith('horario'): h=''.join(f'<img src="/img/{x}.webp" style="width:100%;display:block;margin-bottom:22px;transform:rotate({[3,-2][i]}deg);box-shadow:0 14px 30px -14px #0008">' for i,x in enumerate(im)); caja='right:50px;top:-24px;width:500px'
            else: h=''.join(f'<img src="/img/{x}.webp" style="position:absolute;top:{[0,70][i]}px;left:{[0,190][i]}px;width:{400 if len(im)>1 else 440}px;transform:rotate({[-4,5][i]}deg);box-shadow:0 14px 30px -14px #0008">' for i,x in enumerate(im)); caja='right:30px;top:52px;width:'+('580px' if len(im)>1 else '470px')
            pie='Con el nombre que escribas' if n=='dibujos' else 'Gratis, en PDF para imprimir'
            await pg.evaluate("([h,t,c,p])=>{document.body.style.cssText='margin:0;padding:0';document.body.innerHTML=`<div style=\"width:1200px;height:630px;position:relative;overflow:hidden;background:#0A807B url(/arana.svg);background-size:330px;font-family:Gabarito;color:#fff\"><div style=\"position:absolute;left:60px;top:58px;width:510px\"><span class=\"logo\" style=\"display:inline-block;font-size:27px\">Rotulito</span><div style=\"font:800 62px/1.05 Gabarito;margin-top:40px;text-wrap:balance\">${t}</div><div style=\"font:600 30px/1.3 Gabarito;margin-top:22px\">${p}</div></div><div style=\"position:absolute;${c}\">${h}</div></div>`}",[h,t,caja,pie])
            await pg.wait_for_load_state('networkidle'); await pg.wait_for_timeout(300)
            Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').save(f'fuente/img/compartir/{n}.jpg','JPEG',quality=84,optimize=True,progressive=True)
        await b.close()
asyncio.run(main())

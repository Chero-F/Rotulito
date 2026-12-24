# Imágenes del sitio (portada para compartir, íconos, muestras). Necesita playwright y Chrome. Uso: python3 herramientas/imagenes.py
import asyncio, http.server, threading, io
from playwright.async_api import async_playwright
from PIL import Image
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='public',**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8127),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
BASE="document.body.innerHTML=defArana()+'<div id=\"x\"></div>';document.body.style.cssText='margin:0;padding:0;background:none';const K=(o)=>armarKit({nombre:'Valentina',apellido:'Gómez',grado:'3.º B',escuela:'Escuela Manuel Belgrano',letra:'cur',diseno:'capibara',materias:NIVELES.primaria.m,...o});"
def web(b,p,q=86,fmt='WEBP',size=None):
    m=Image.open(io.BytesIO(b)); m=m.resize(size,Image.LANCZOS) if size else m
    if fmt=='JPEG': m=m.convert('RGB')
    m.save(p,fmt,quality=q)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        async def foto(w,h,js,sel='#x',transp=True):
            pg=await b.new_page(viewport={'width':w,'height':h}); await pg.goto('http://127.0.0.1:8127/'); await pg.wait_for_timeout(300)
            await pg.evaluate('()=>{'+BASE+js+'}'); await pg.wait_for_timeout(250); r=await pg.locator(sel).screenshot(omit_background=transp); await pg.close(); return r
        for l,d,n in (('may','unicornio',{'nombre':'Emma','apellido':'Ríos','grado':'Sala de 5'}),('imp','espacio',{'nombre':'Bautista','apellido':'Ruiz','grado':'2.º A'}),('cur','dino',{'nombre':'Joaquín','apellido':'Peña','grado':'3.º B'})):
            o=str({**n,'letra':l,'diseno':d,'escuela':''})
            web(await foto(552,372,f"const k=K({o});x.style.width='552px';x.innerHTML=aSVG(k,k.sim.cua,'0 0 92 62','style=\"display:block\"');"),f'fuente/img/letra-{l}.webp')
        web(await foto(1040,524,"const k=K({diseno:'capibara'});x.style.width='1040px';x.innerHTML=escena(k).replace('<svg ','<svg style=\"display:block\" ');"),'fuente/img/utiles.webp')
        port="const k=K({diseno:'capibara'}),d=DISENOS;x.style.cssText='width:1200px;height:630px;position:relative;overflow:hidden;background:#0A807B url(/arana.svg);background-size:330px;font-family:Gabarito;color:#fff';x.innerHTML='<div style=\"position:absolute;left:60px;top:58px;width:560px\"><span class=\"logo\" style=\"display:inline-block;font-size:27px\">Rotulito</span><div style=\"font:800 63px/1.04 Gabarito;margin-top:34px\">Etiquetas escolares con su nombre, listas para imprimir</div></div><div style=\"position:absolute;left:60px;bottom:52px;display:flex;gap:14px\">'+['dino','espacio','unicornio','hornero','ajolote','gato'].map(i=>{const q=d.find(z=>z.id===i);return '<div style=\"width:84px;height:84px;border-radius:14px;border:4px solid #fff;overflow:hidden;background:'+PAPELES.find(z=>z.id===q.papel).c+'\">'+aSVG({sim:{}},q.art.back,'-8 -14 216 214','style=\"display:block\"')+'</div>'}).join('')+'</div><div style=\"position:absolute;right:56px;top:196px;width:470px;transform:rotate(3deg);border-radius:26px;box-shadow:0 0 0 7px #fff\">'+aSVG(k,k.sim.cua,'0 0 92 62','style=\"display:block\"')+'</div>';"
        web(await foto(1200,630,port,transp=False),'fuente/img/portada.jpg',88,'JPEG')
        pg=await b.new_page(viewport={'width':180,'height':180}); await pg.goto('http://127.0.0.1:8127/icono.svg'); web(await pg.screenshot(),'fuente/img/icono-180.png',fmt='PNG'); await b.close()
asyncio.run(main())

# Genera las hojas gratis (fuente/gratis/*.pdf), sus muestras y las imágenes de las páginas de búsqueda. Uso: python3 herramientas/gratis.py
import asyncio, base64, io, os
from playwright.async_api import async_playwright
from PIL import Image
JS=['fuente/js/arana.js','fuente/js/fonts.js','fuente/js/art.js','fuente/js/kit.js','src/pdf.txt','herramientas/gratis.js']
def web(b,p,ancho,q=84):
    m=Image.open(io.BytesIO(b)).convert('RGB'); m=m.resize((ancho,round(m.height*ancho/m.width)),Image.LANCZOS); m.save(p,'WEBP',quality=q,method=6); return m.size
async def main():
    os.makedirs('fuente/gratis',exist_ok=True); os.makedirs('fuente/img/dibujos',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=await b.new_page(viewport={'width':1300,'height':900}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
        await pg.set_content('<body style="margin:0;background:#fff"><div id=d></div><div id=x></div>')
        await pg.add_script_tag(content='\n;\n'.join(open(f,encoding='utf-8').read() for f in JS))
        await pg.evaluate("()=>{document.getElementById('d').innerHTML=defArana();window.X=document.getElementById('x')}")
        for n in await pg.evaluate('()=>Object.keys(window.GR=gratis())'):
            pdf=await pg.evaluate("async n=>{const f=await aPDF(GR[n].kit,GR[n].t),r=new FileReader();return new Promise(o=>{r.onload=()=>o(r.result.split(',')[1]);r.readAsDataURL(f)})}",n)
            open(f'fuente/gratis/{n}.pdf','wb').write(base64.b64decode(pdf))
            for i in range(await pg.evaluate('n=>GR[n].kit.hojas.length',n)):
                if n=='caratulas-a4': continue
                w,h=await pg.evaluate("([n,i])=>{const k=GR[n].kit,h=k.hojas[i];X.style.cssText=`width:${h.W*4}px;background:#fff`;X.innerHTML=n.startsWith('caratulas')?aSVG(k,h.k,'33 32 156 224','style=\"display:block\"'):hojaSVG(k,h).replace('<svg ','<svg style=\"display:block\" ');return [h.W,h.H]}",[n,i])
                nom=n if n!='caratulas-carpeta-n3' else 'caratula-de-'+['lengua','matematica','ciencias-naturales','ciencias-sociales','ingles'][i]
                if n.startswith('abecedario'): nom=['abecedario-imprenta-y-cursiva','abecedario-en-cursiva','cursiva-para-practicar'][i]
                print(nom,web(await pg.locator('#x').screenshot(),f'fuente/img/{nom}.webp',620 if w>h else 520))
        ej=[('capibara','Valentina','cur'),('dino','Bautista','may'),('espacio','Benjamín','imp'),('unicornio','Emma','may'),('hornero','Felipe','imp'),('ajolote','Olivia','cur'),('gato','Martina','cur'),('auto','Lautaro','may'),('zorro','Joaquín','cur'),('conejo','Catalina','imp'),('pinguino','Santino','may'),('llama','Jazmín','cur'),('yaguarete','Thiago','imp'),('tiburon','Dante','may'),('robot','Lorenzo','imp'),('bomberos','Ciro','cur')]
        for d,nom,l in ej:
            await pg.evaluate("([d,n,l])=>{const k=armarKit({nombre:n,apellido:'',grado:'2.º A',escuela:'',letra:l,diseno:d,papel:'',materias:['Lengua']});X.style.cssText='width:920px;background:#fff';X.innerHTML=aSVG(k,[{g:[1,0,0,1,0,0],k:k.sim.cua},{g:[1.15,0,0,1.15,96,0],k:k.sim.red},{g:[1.02,0,0,1.02,96,49],k:[{k:k.sim.ut0}]}],'-2 -2 146 73','style=\"display:block\"')}",[d,nom,l])
            web(await pg.locator('#x').screenshot(),f'fuente/img/dibujos/etiquetas-escolares-{d}.webp',560)
        print(er); await b.close()
asyncio.run(main())

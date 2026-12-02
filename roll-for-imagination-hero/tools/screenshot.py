import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        async def run(name,w,h,moves,mobile=False):
            ctx = await b.new_context(viewport={'width':w,'height':h}, device_scale_factor=1, has_touch=mobile, is_mobile=mobile)
            pg = await ctx.new_page()
            logs=[]; pg.on('console',lambda m:logs.append(m.text)); pg.on('pageerror',lambda e:logs.append('ERR '+str(e)))
            await pg.goto('http://localhost:8000/index.html'); await pg.wait_for_timeout(2500)
            await pg.screenshot(path=f'shots/{name}_idle.png')
            for tag,(x,y) in moves.items():
                await pg.mouse.move(x,y); await pg.wait_for_timeout(1600)
                await pg.screenshot(path=f'shots/{name}_{tag}.png')
            if mobile:
                await pg.evaluate('window.scrollTo(0,document.body.scrollHeight)'); await pg.wait_for_timeout(600)
                await pg.screenshot(path=f'shots/{name}_scroll.png')
            print(name, logs[:5], await pg.evaluate("document.getElementById('hero-title').className"))
            await ctx.close()
        await run('d',1672,941,{'tl':(100,100),'br':(1570,850)})
        await run('m',390,844,{},True)
        await b.close()
asyncio.run(main())

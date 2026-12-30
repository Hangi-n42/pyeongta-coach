const {
  app,
  BrowserWindow
} = require('electron');
const fs = require('fs'),
  path = require('path'),
  os = require('os');
const testDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pyeongta-test-'));
app.setPath('userData', testDir);
app.on('quit', () => fs.rmSync(testDir, {
  force: true,
  recursive: true,
  maxRetries: 2
}));
app.on('window-all-closed', () => {});
app.whenReady().then(async () => {
  try {
    for (const [width, height] of [[390, 844], [1366, 900], [320, 640]]) {
      const w = new BrowserWindow({
        width,
        height,
        show: false,
        frame: false,
        webPreferences: {
          offscreen: true,
          partition: 'test' + width,
          sandbox: true
        }
      });
      const wc = w.webContents;
      const errors = [],
        requests = [];
      wc.on('console-message', e => {
        if (e.level === 'error') errors.push(e.message);
      });
      wc.session.webRequest.onBeforeRequest({
        urls: ['http://*/*', 'https://*/*']
      }, (r, c) => {
        requests.push(r.url);
        c({
          cancel: true
        });
      });
      const run = async fn => wc.executeJavaScript('(' + fn.toString() + ')()', true);
      const pause = ms => new Promise(r => setTimeout(r, ms));
      const view = async key => {
        await pause(260);
        const dims = await run(() => [document.body.scrollWidth, innerWidth, document.body.innerText.slice(0, 65)]);
        if (dims[1] !== width || dims[0] > width) throw Error(key + ' viewport mismatch ' + dims);
      };
      await w.loadFile(path.resolve('docs/index.html'));
      wc.enableDeviceEmulation({
        screenPosition: "desktop",
        screenSize: {
          width,
          height
        },
        viewSize: {
          width,
          height
        },
        scale: 1,
        deviceScaleFactor: 1,
        viewPosition: {
          x: 0,
          y: 0
        }
      });
      const init = async () => run(() => {
        window.click = t => {
          let b = [...document.querySelectorAll('button')].find(el => el.textContent.trim() === t || el.getAttribute('aria-label') === t);
          if (!b || b.disabled) throw Error('missing button ' + t + ' ' + document.body.innerText.slice(0, 110));
          b.click();
        };
        window.input = (s, text) => {
          let e = document.querySelector(s);
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, text);
          e.dispatchEvent(new Event('input', {
            bubbles: true
          }));
        };
        window.confirm = () => true;
      });
      await init();
      const step = async fn => {
        await pause(90);
        await run(fn);
      };
      await view('start');
      await step(() => input('input', '새싹테스트#KR1'));
      await step(() => click('멍코치와 시작하기'));
      await view('home');
      await step(() => input('.field input', '아리'));
      await step(() => document.querySelector('.champMain').click());
      await view('guide');
      await step(() => window.dispatchEvent(new KeyboardEvent('keydown', {
        key: '/'
      })));
      await step(() => input('dialog input', 'ㄷㅁㅄ 거인 유레카'));
      await view('compare');
      await step(() => {
        if (!document.querySelector('dialog').innerText.includes('대마법사')) throw Error('jamo');
        click('상세 비교');
      });
      await step(() => click('내 증강에 담기'));
      await step(() => click('닫기'));
      await step(() => click('이 챔피언으로 기록'));
      await step(() => click('승리'));
      await view('journal');
      await step(() => click('한 판 저장하기'));
      await step(() => {
        if (!document.querySelector('.logrow').innerText.includes('아리')) throw Error('wrong champion');
      });
      await w.loadFile(path.resolve('docs/index.html'));
      wc.enableDeviceEmulation({
        screenPosition: "desktop",
        screenSize: {
          width,
          height
        },
        viewSize: {
          width,
          height
        },
        scale: 1,
        deviceScaleFactor: 1,
        viewPosition: {
          x: 0,
          y: 0
        }
      });
      await init();
      await step(() => {
        if (!document.querySelector('h1').innerText.includes('1승')) throw Error('reload');
        click('오늘 해냈어요');
      });
      await step(() => click('내 정보'));
      await step(() => {
        window.bk = null;
        URL.createObjectURL = b => {
          window.bk = b;
          return '#';
        };
        HTMLAnchorElement.prototype.click = () => {};
        click('기록 백업하기');
      });
      await step(() => click('기록 삭제하고 새로 시작'));
      await step(() => {
        let dt = new DataTransfer();
        dt.items.add(new File([window.bk], 'backup.json', {
          type: 'application/json'
        }));
        let el = document.querySelector('input[type=file]');
        el.files = dt.files;
        el.dispatchEvent(new Event('change', {
          bubbles: true
        }));
      });
      await step(() => {
        if (!document.querySelector('h1').innerText.includes('1승')) throw Error('restore');
        click('업적');
      });
      await step(() => {
        if (!document.querySelector('.level').innerText.includes('10 XP')) throw Error('xp');
      });
      await view('success');
      if (errors.length || requests.length) throw Error(JSON.stringify({
        errors,
        requests
      }));
      console.log(width, height, 'OK');
      w.destroy();
    }
    app.exit(0);
  } catch (e) {
    console.log(e.stack);
    app.exit(1);
  }
});

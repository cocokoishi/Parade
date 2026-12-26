'use strict';
const {chromium} = require('playwright-core');

// Headless Linux can use Mesa without a display or physical graphics card.
// ANGLE SwiftShader remains available for systems without surfaceless EGL.
function launch(webgl = true) {
  const args = ['--disable-dev-shm-usage'];
  const env = {...process.env};
  if (!webgl) {
    args.push('--disable-webgl','--disable-gpu','--disable-3d-apis','--disable-software-rasterizer');
  } else if (process.platform === 'linux' && process.env.PARADE_GL !== 'swiftshader') {
    args.push('--use-gl=angle','--use-angle=gl-egl','--ignore-gpu-blocklist',
      '--enable-gpu','--enable-webgl','--disable-software-rasterizer','--ozone-platform=headless');
    Object.assign(env,{LIBGL_ALWAYS_SOFTWARE:'1', EGL_PLATFORM:'surfaceless',
      LP_NUM_THREADS:process.env.LP_NUM_THREADS || '2', MESA_LOADER_DRIVER_OVERRIDE:'swrast'});
  } else {
    args.push('--use-angle=swiftshader','--enable-unsafe-swiftshader');
  }
  return chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',
    args,env,timeout:120000});
}
module.exports = launch;

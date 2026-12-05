#!/usr/bin/node
const { spawn } = require('child_process')

const installFfmpeg = process.argv.slice(2)[0]

if (!installFfmpeg) {
  console.log('INSTALL_FFMPEG not set, skipping ffmpeg install')
  process.exit(0)
}

if (installFfmpeg !== 'true') {
  console.log(`INSTALL_FFMPEG must be 'true' or unset, got '${installFfmpeg}', ffmpeg installation failed`)
  process.exit(1)
}

console.log('Installing ffmpeg')

const install = spawn(`${__dirname}/default.sh`, [], { stdio: 'inherit' })

install.on('error', function (error) {
  console.log('child process errored with ' + error.toString())
  process.exit(1)
})

install.on('exit', function (code) {
  console.log('child process exited with code ' + code.toString())
  process.exit(code)
})

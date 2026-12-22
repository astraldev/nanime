// jsdom stamps frames on its own clock, and AnimeJS 5 reads that stamp
const nextFrame = window.requestAnimationFrame.bind(window)

window.requestAnimationFrame = callback => nextFrame(() => callback(performance.now()))

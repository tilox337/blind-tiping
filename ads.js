// Публичные ID баннеров из кабинета РСЯ. Пустое значение отключает место.
;(() => {
  const slots = { guide: '', results: '' }
  const valid = id => /^R-[A-Z]-\d+-\d+$/.test(id)
  if (location.protocol === 'file:' || !Object.values(slots).some(valid)) return

  const queue = window.yaContextCb = window.yaContextCb || []
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://yandex.ru/ads/system/context.js'

  queue.push(() => {
    function show(name) {
      const blockId = slots[name]
      const host = document.getElementById('ad-' + name)
      if (!valid(blockId) || !host || host.childElementCount) return
      const box = document.createElement('div')
      box.id = 'yandex_rtb_' + blockId
      host.append(box)
      let done = false
      function settle(filled) {
        if (done) return
        done = true
        clearTimeout(timeout)
        if (filled) host.classList.add('ad-ready')
        else box.remove()
      }
      const timeout = setTimeout(() => settle(false), 15000)
      try {
        window.Ya.Context.AdvManager.render({
          blockId,
          renderTo: box.id,
          onError: data => { if (data?.type !== 'warning') settle(false) },
          onRender: data => settle(['direct', 'rtb'].includes(data?.product))
        }, () => settle(false))
      } catch {
        settle(false)
      }
    }

    show('guide')
    const results = document.getElementById('results')
    const observer = new MutationObserver(checkResults)
    function checkResults() {
      if (results.hidden) return
      observer.disconnect()
      show('results')
    }
    observer.observe(results, {attributes:true, attributeFilter:['hidden']})
    checkResults()
  })
  document.head.append(script)
})()

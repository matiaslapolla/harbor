.pragma library

// A bank is the set of workspaces one monitor owns. Items in `workspaces`
// are { id, monitor } with `monitor` as a monitor name (or null).

// One bank per row of number keys: 1…9, 0.
var BANK_SIZE = 10

function labelFor(number) {
  return number === BANK_SIZE ? "0" : String(number)
}

function bankFor(workspaces, monitorName, count) {
  if (!workspaces || !monitorName) return []
  var ids = []
  for (var i = 0; i < workspaces.length; i++) {
    var ws = workspaces[i]
    if (ws && ws.id > 0 && ws.monitor === monitorName && ids.indexOf(ws.id) === -1) ids.push(ws.id)
  }
  ids.sort(function(a, b) { return a - b })
  return ids.slice(0, Math.max(0, count)).map(function(id, index) {
    return { id: id, label: labelFor(index + 1) }
  })
}

// Id of the workspace `step` places away from `currentId`, wrapping around.
// An id outside the bank steps from the start; an empty bank yields -1.
function neighbour(bank, currentId, step) {
  if (!bank || bank.length === 0) return -1
  var index = -1
  for (var i = 0; i < bank.length; i++) if (bank[i].id === currentId) index = i
  if (index === -1) return bank[0].id
  var next = ((index + step) % bank.length + bank.length) % bank.length
  return bank[next].id
}

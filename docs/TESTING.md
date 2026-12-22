# Testing checklist

- [ ] Open index.html through a local HTTP server.
- [ ] Start Level 1 and tune both nodes.
- [ ] Confirm a correctly tuned pulse only opens a lock in its active phase.
- [ ] Confirm incorrect wavelength/deviation does not open a lock.
- [ ] Complete Level 1 and enter Level 2.
- [ ] Confirm shards move and collisions drain stability.
- [ ] Confirm timer expiry and zero stability show loss.
- [ ] Confirm R restarts the current level.
- [ ] Confirm sound can be toggled off.
- [ ] Run npm test.
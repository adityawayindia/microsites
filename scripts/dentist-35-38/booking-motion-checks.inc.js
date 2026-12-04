if (scope === 'booking-motion') {
 const dialog = page.locator('#bookingModal');
 const open = page.locator('#openBookingBtn');
 const close = page.locator('#bookingModalClose');
 for (const isMyths of [false, true]) {
  const destination = isMyths ? base + (param ? '/qa-dentist-' + num + '/myth-busters' : '/myth-busters.html') : url;
  await go(destination);
  await record((isMyths ? 'Myth Busters' : 'Home') + ' booking close target and mode switch', async () => {
   for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await open.click();
    await page.locator('#fullName').fill('Sample Patient');
    await page.locator('#onlineConsultTab').click();
    assert.equal(await page.locator('#fullName').inputValue(), 'Sample Patient');
    assert(await close.evaluate(button => {
     const rect = button.getBoundingClientRect();
     return rect.width >= 44 && rect.height >= 44 &&
      button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
    }));
    await close.click({ timeout: 2000 });
    await dialog.waitFor({ state: 'hidden' });
    await open.click();
    await page.locator('#clinicVisitTab').click();
    await close.click();
    await dialog.waitFor({ state: 'hidden' });
   }
   return 'Close button receives clicks on both modes at all three widths';
  });
 }
 await record('Sequential row reveals, rapid switching and reduced motion', async () => {
  await open.click();
  const check = id => page.locator('#'+id).evaluate(tab => {
   tab.click();
   const form = document.getElementById('bookingForm');
   return form.getAnimations({subtree:true}).filter(a=>a.id==='booking-row-reveal')
    .map(a=>({ delay:a.effect.getTiming().delay, target:a.effect.target.className }));
  });
  for (const id of ['onlineConsultTab','clinicVisitTab','onlineConsultTab']) {
   const groups = await check(id);
   assert.equal(groups.length,7);
   assert.deepEqual(groups.map(g=>g.delay),[0,24,48,72,96,120,144]);
   assert(groups[0].target.includes('booking-form-row'));
   assert(groups.at(-1).target.includes('booking-submit-btn'));
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#clinicVisitTab').click();
  assert.deepEqual(await check('onlineConsultTab'), []);
  await close.click();
 });
}

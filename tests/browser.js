// Run against a local GymTrack preview with playwright-cli run-code --filename tests/browser.js.
async page => {
  page.setDefaultTimeout(6000);
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const button = name => page.getByRole('button', {name, exact:true});
  const timer = () => page.locator('#timer-value').textContent();
  const data = () => page.evaluate(() => JSON.parse(localStorage.getItem('gymtracker-iphone14plus')));
  const upload = content => page.locator('#backup-file').setInputFiles({
    name:'gymtrack-test.json', mimeType:'application/json', buffer:Buffer.from(content)
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  // Isolate the exercise catalogue so the workflow can also be tested offline.
  await page.route('https://raw.githubusercontent.com/yuhonas/free-exercise-db/**', route =>
    route.request().resourceType() === 'fetch' ? route.fulfill({json:[{
      id:'Test_Exercise', name:'Test Exercise', primaryMuscles:['chest'],
      images:['Test_Exercise/0.jpg'], instructions:['Test instructions.']
    }]}) : route.fulfill({status:204}));
  await page.clock.install();
  await page.reload();
  await page.evaluate(() => localStorage.removeItem('gymtracker-iphone14plus'));
  await page.reload();
  await page.setViewportSize({width:390,height:844});

  const firstModel = await page.locator('.today-feature canvas').elementHandle();
  await page.getByRole('button',{name:/Lower A/}).click();
  assert(await page.locator('#today-plan h2').textContent() === 'Lower A', 'Selecting a card did not update the featured plan');
  assert(await firstModel.evaluate(el => el.isConnected), 'Plan switch replaced the live model');
  await page.getByRole('button',{name:/Upper A/}).click();
  await page.getByText('Zarządzaj planami',{exact:true}).click();
  await button('Nowy plan').click();
  await page.getByLabel('Nazwa planu').fill('Testowy plan');
  await page.keyboard.press('Escape');
  assert(!(await page.getByRole('dialog').isVisible()), 'Plan dialog did not close');
  await button('Rozpocznij trening').click();
  const firstWeight = page.locator('[data-initial-weight]').first();
  await firstWeight.fill('-1');
  await button('Rozpocznij').click();
  assert(await page.getByRole('dialog').isVisible(), 'Negative starting weight started workout');
  await firstWeight.fill('40.5');
  await button('Rozpocznij').click();
  const preset = page.getByLabel('Czas przerwy', {exact:true});
  await preset.selectOption('120');
  assert(await timer() === '02:00', '120-second preset did not apply');
  await preset.selectOption('60');
  assert(await timer() === '01:00', '60-second preset did not apply');
  await preset.selectOption('custom');
  await page.getByLabel(/Czas w sekundach/).fill('0');
  await page.getByRole('dialog').getByRole('button',{name:'Ustaw czas'}).click();
  assert(await page.getByRole('dialog').isVisible(), 'Invalid custom duration accepted');
  await page.getByLabel(/Czas w sekundach/).fill('75');
  await page.getByRole('dialog').getByRole('button',{name:'Ustaw czas'}).click();
  assert(await timer() === '01:15', 'Custom duration did not apply');

  await button('Uruchom stoper').click();
  await page.clock.runFor(2500);
  assert(await timer() === '01:13', 'Timer did not count down');
  await button('Wstrzymaj odliczanie').click();
  const paused = await timer();
  await page.clock.runFor(3000);
  assert(await timer() === paused, 'Paused timer continued running');
  await button('Wznów odliczanie').click();
  await page.clock.runFor(1500);
  assert(await timer() !== paused, 'Timer did not resume');
  await button('Resetuj stoper').click();
  assert(await timer() === '01:15', 'Reset ignored the configured duration');

  const weight = page.locator('#set-weight');
  assert(await weight.inputValue() === '40.5', 'Starting weight lost decimal');
  await button('Dodaj 0,5 kg').click();
  assert(await weight.inputValue() === '41', 'Half kilo addition failed');
  await button('Odejmij 0,5 kg').click();
  assert(await weight.inputValue() === '40.5', 'Half kilo subtraction failed');
  await weight.fill('0');
  await button('Odejmij 0,5 kg').click();
  assert(await weight.inputValue() === '0', 'Subtraction made weight negative');
  await weight.fill('-0.5');
  await button('Zapisz serię').click();
  assert((await data()).active.sets.length === 0, 'Negative series weight was accepted');
  await weight.fill('40.5');
  const reps = page.locator('#set-reps');
  await reps.fill('0');
  await button('Zapisz serię').click();
  assert((await data()).active.sets.length === 0, 'Zero reps were accepted');
  await reps.fill('8');
  const saveButton = button('Zapisz serię');
  await saveButton.focus();
  const top = await saveButton.evaluate(el => el.getBoundingClientRect().top + scrollY);
  await page.keyboard.press('Enter');
  assert((await data()).active.sets[0].weight === 40.5, 'Series was lost or decimal was rounded');
  await page.locator('#set-confirmation').filter({hasText:'Seria 1 zapisana'}).waitFor();
  const progressbar = page.locator('.workout-progress[role="progressbar"]');
  const seriesSummary = await page.locator('.workout-progress-label span:last-child').textContent();
  const plannedSeries = Number(seriesSummary.match(/1 z (\d+) serii/)?.[1]);
  assert(Number.isInteger(plannedSeries) && plannedSeries > 0, 'Workout progress summary has no planned-set count');
  assert(await progressbar.getAttribute('aria-valuemin') === '0' && await progressbar.getAttribute('aria-valuemax') === '100', 'Workout progressbar has invalid bounds');
  assert(await progressbar.getAttribute('aria-valuenow') === String(Math.round(100 / plannedSeries)), 'Workout progressbar did not announce the saved set');
  assert(await page.locator('#workout-set-log li').count() === 1, 'Saved series not appended');
  assert(await reps.inputValue() === '8', 'Saving reset the next series input');
  assert(await saveButton.evaluate((el, top) => el === document.activeElement && Math.abs(el.getBoundingClientRect().top + scrollY - top) < 1, top), 'Save changed focus or layout');
  await page.clock.runFor(2000);
  await page.reload();
  await button('Wróć do treningu').click();
  assert(await timer() === '01:13' && await button('Wstrzymaj odliczanie').isVisible(), 'Running timer did not survive reload');
  await page.clock.fastForward(74000);
  assert(await timer() === '00:00' && await button('Uruchom stoper').isVisible(), 'Timer did not expire');
  await button('Cofnij ostatnią serię').click();
  await button('Zakończ i zapisz trening ↗').click();
  assert(!(await page.getByRole('dialog').isVisible()), 'Empty workout accepted');
  await button('Zapisz serię').click();
  await button('Zakończ i zapisz trening ↗').click();
  await button('Zapisz trening').click();
  await page.getByRole('heading', {name:'Dziennik', exact:true}).waitFor();
  assert((await data()).sessions.length === 1, 'Workout missing from history');
  await page.getByRole('heading', {name:'Trening zapisany',exact:true}).waitFor();
  assert(await page.locator('.session-recap canvas').count() === 1, 'Saved workout is missing its model');
  await button('Zobacz progres').click();
  assert(await page.locator('[data-steel-model="dumbbell"]').count() === 1, 'Progress model missing');


  await button('Dzisiaj').click();
  await page.getByText('Kopia danych',{exact:true}).click();
  const downloadPromise = page.waitForEvent('download');
  await button('Pobierz kopię').click();
  const download = await downloadPromise;
  assert(/^gymtrack-kopia-.*\.json$/.test(download.suggestedFilename()), 'Wrong export filename');
  const copy = await download.path();
  await upload('{');
  await page.locator('#backup-error').filter({hasText:/nieprawidłowy JSON/}).waitFor();
  await upload(JSON.stringify({format:'gymtrack',version:9,data:{}}));
  await page.locator('#backup-error').filter({hasText:/plik kopii GymTrack/}).waitFor();
  await upload(JSON.stringify({format:'gymtrack',version:1,data:{sessions:[null]}}));
  await page.locator('#backup-error').filter({hasText:/nieprawidłowe dane/}).waitFor();
  assert((await data()).sessions.length === 1, 'Failed import overwrote history');

  await page.locator('#backup-file').setInputFiles(copy);
  await page.getByRole('heading',{name:'Wczytać kopię danych?'}).waitFor();
  await page.keyboard.press('Escape');
  assert((await data()).sessions.length === 1, 'Cancelling import changed data');
  await page.evaluate(() => localStorage.removeItem('gymtracker-iphone14plus'));
  await page.reload();
  await page.locator('#backup-file').setInputFiles(copy);
  await button('Wczytaj i zastąp').click();
  await page.getByRole('heading',{name:'Dzisiaj'}).waitFor();
  const restored = await data();
  assert(restored.sessions[0].sets[0].weight === 40.5 && restored.prefs.rest === 75, 'Downloaded backup did not restore data');

  await button('Ćwiczenia').click();
  await page.getByRole('button',{name:/Test Exercise/}).waitFor();
  await page.getByLabel('Szukaj ćwiczenia').fill('bez wyników');
  await page.getByText('Brak wyników',{exact:true}).waitFor();
  for (const width of [320,390,1440]) {
    await page.setViewportSize({width,height:844});
    for (const name of ['Dzisiaj','Dziennik','Progres','Ćwiczenia']) {
      await button(name).click();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name} overflow at ${width}px`);
    }
  }
  // Check both the 30-day boundary and the comparison with the preceding period.
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('gymtracker-iphone14plus'));
    saved.sessions = [[0,100],[1,50],[8,200],[30,175]].map(([days,weight], index) => {
      const day = new Date();
      day.setHours(12, 0, 0, 0);
      day.setDate(day.getDate() - days);
      const date = day.toISOString();
      return {id:'analytics-'+index, plan:'upper-a', date, duration:15,
        sets:[{exercise:'bench', weight, reps:1, rir:2, date}]};
    });
    localStorage.setItem('gymtracker-iphone14plus', JSON.stringify(saved));
  });
  await page.reload();
  await page.setViewportSize({width:390,height:844});
  assert(await page.locator('.consistency-grid .has-session').count() === 3, '30-day activity marked the wrong days');
  await button('Progres').click();
  assert(await page.locator('[data-activity-metric="volume"] strong').textContent() === '350 kg', 'Incorrect 30-day volume');
  assert((await page.locator('.analytics-comparison').textContent()).includes('+100%'), 'Incorrect previous-period comparison');
  await button('7 dni').click();
  assert(await page.locator('[data-activity-metric="volume"] strong').textContent() === '150 kg', 'Incorrect 7-day volume');
  await page.locator('[data-activity-metric="sessions"]').click();
  const daySlider = page.getByLabel('Przejrzyj dni');
  await daySlider.focus();
  await daySlider.press('Home');
  assert((await daySlider.getAttribute('aria-valuetext')).endsWith(' · 0'), 'Empty day is not readable');
  await daySlider.press('End');
  assert((await daySlider.getAttribute('aria-valuetext')).endsWith(' · 1'), 'Active day is not readable');
  await page.locator('.analytics-bars').click({position:{x:2,y:10}});
  assert(await daySlider.inputValue() === '0', 'Tapping a plot day did not update the reading');
  assert(await page.locator('.consistency-weekdays span').count() === 7, 'Missing weekday headings');
  assert(await page.locator('.chart-heading strong').textContent() === '100 kg', 'Latest exercise weight is not chronological');
  await button('Objętość ćwiczenia').click();
  assert(await page.getByRole('img',{name:'Objętość ćwiczenia w kolejnych sesjach'}).isVisible(), 'Exercise volume chart unavailable');

  await page.setViewportSize({width:390,height:844});
  const navButtons = page.locator('#mobile-nav .nav-btn');
  for (let i=0; i<await navButtons.count(); i++) {
    const box = await navButtons.nth(i).boundingBox();
    assert(box && box.width >= 44 && box.height >= 44, `Bottom navigation item ${i+1} is smaller than a 44px touch target`);
  }
  await navButtons.first().focus();
  await page.keyboard.press('Tab');
  const keyboardFocus = await page.evaluate(() => {
    const el = document.activeElement;
    return {visible:el.matches(':focus-visible'),outlineWidth:parseFloat(getComputedStyle(el).outlineWidth)};
  });
  assert(keyboardFocus.visible && keyboardFocus.outlineWidth >= 2, 'Keyboard focus is not visibly outlined on mobile');

  await page.emulateMedia({reducedMotion:'reduce'});
  await button('Dziennik').click();
  await page.locator('.screen.motion').waitFor();
  assert(await page.locator('.screen.motion').evaluate(el => getComputedStyle(el).animationName) === 'none', 'Screen transition ignored reduced motion');
  await page.evaluate(() => {
    window.__sessionTransitionCalls = 0;
    window.gymtrackSessionTransition = () => { window.__sessionTransitionCalls++; };
  });
  await page.locator('.history-line').first().click();
  assert(await page.evaluate(() => window.__sessionTransitionCalls) === 0, 'Journal Flip transition ran with reduced motion enabled');
  assert(await page.getByRole('dialog').isVisible(), 'Session details did not open with reduced motion enabled');
  await button('Zamknij').click();

  assert(errors.length === 0, errors.join('\n'));
  console.log('Passed: timer, half-kilo controls, weight validation, workout, backup, catalogue, responsive layout');
}

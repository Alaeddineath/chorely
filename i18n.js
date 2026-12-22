/* Chorely translations: English, French and Arabic. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChorelyI18n = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var LANGS = {
    en: { name: 'English', dir: 'ltr', locale: 'en-GB' },
    fr: { name: 'Français', dir: 'ltr', locale: 'fr-FR' },
    ar: { name: 'العربية', dir: 'rtl', locale: 'ar-DZ' }
  };

  var STRINGS = {
    en: {
      pageTitle: 'Chorely: household chores, shared fairly',
      tagline: 'Housework, shared fairly',
      skipLink: 'Skip to content', sections: 'Sections', language: 'Language', toggleTheme: 'Switch light or dark', settings: 'Settings',
      close: 'Close', cancel: 'Cancel', undo: 'Undo', undone: 'Undone', save: 'Save', saved: 'Saved',
      today: 'Today', week: 'Week', chores: 'Chores', people: 'People', fairness: 'Fairness',

      emptyTitle: 'Share the housework without the arguments',
      emptyHint: 'Add the people at home and the chores that keep coming back. Chorely works out what is due each day and whose turn it is, skips anyone who is away, and shows whether everyone is doing their share.',
      setUpHome: 'Set up your home', trySample: 'Try with a sample home',
      pitch1: 'Chores repeat on their own: every few days, on set weekdays or once a month',
      pitch2: 'Turns rotate, or go to whoever has done the least lately',
      pitch3: 'Away for a few days? Your chores go to the others while you are gone',
      sampleLoaded: 'Added a sample home with three weeks of history. Erase it any time from Settings.',
      setupIntro: 'Who lives with you? Add everyone who helps out, yourself first. You can change this later.',
      personN: 'Person {n}', yourName: 'Your name', addAnother: '+ Add another person',
      pickStarters: 'Start with these chores', starterHint: 'Each comes with a usual rhythm and effort. You can change any of them, or add more later.',
      startPlanning: 'Start planning', needOnePerson: 'Add at least one name.', homeReady: 'Your home is ready. Here is today.',

      leftToday: { one: '{n} chore left today', other: '{n} chores left today' },
      allDone: 'All done for today', noChoresYet: 'No chores yet',
      allDoneHint: 'Nothing else is due today. Enjoy it.', noChoresHint: 'Add the chores that keep coming back and Chorely will plan them.',
      lateCount: { one: '{n} of them is overdue.', other: '{n} of them are overdue.' },
      onTrack: 'Nothing overdue. Nicely done.', ringLabel: '{pct} of today’s chores done',
      addChoresTitle: 'Add your chores', addChoresHint: 'Pick from everyday chores with a sensible rhythm, or make your own.',
      addFromList: 'Add from list', newChore: 'New chore',
      showFor: 'Show chores for', everyone: 'Everyone',
      awayNow: '{name} is away until {date}. Their chores go to the others.',
      awaySoon: '{name} will be away from {from} to {to}. Their chores go to the others then.',
      toDo: 'To do', tapTick: 'Tick when done', markDoneX: 'Mark “{chore}” done', moreFor: 'More for “{chore}”', more: 'More',
      lateN: { one: '{n} day late', other: '{n} days late' },
      nothingForX: 'Nothing left for {name} today.',
      doneToday: 'Done today', pointsN: { one: '{n} point', other: '{n} points' }, wasLate: 'late', notDone: 'Not done', notDoneX: 'Mark “{chore}” not done',
      comingUp: 'Coming up', seeWeek: 'See the week', tomorrow: 'Tomorrow',

      prevWeek: 'Previous week', nextWeek: 'Next week', thisWeek: 'This week', shareWeek: 'Share week', print: 'Print',
      awayList: 'Away: {names}', late: 'late', nothingDone: 'Nothing logged', free: 'Free day',
      weekLoad: 'Who is doing what this week', done: 'Done', planned: 'Planned',
      pointsHint: 'Points measure effort: a quick job is 1, a big one is 5.',

      choresN: { one: '{n} chore', other: '{n} chores' },
      monthlyLoad: 'About {n} points of housework a month, around {each} for each person.',
      room_kitchen: 'Kitchen', room_bathroom: 'Bathroom', room_living: 'Living areas', room_bedroom: 'Bedrooms', room_laundry: 'Laundry',
      room_outdoor: 'Plants and outdoors', room_pets: 'Pets', room_errands: 'Errands', room_other: 'Other',
      paused: 'Paused',

      editX: 'Edit {name}', editPerson: 'Edit person', me: 'Me',
      openToday: { one: '{n} chore today', other: '{n} chores today' }, nothingToday: 'Nothing due today',
      fixedN: { one: 'always does {n} chore', other: 'always does {n} chores' },
      awayUntil: 'Away until {date}', awayFromTo: 'Away from {from} to {to}',
      last4Weeks: 'Last 4 weeks', vsShare: 'Fair share', aboutRight: 'About right',
      overBy: { one: '{n} point over', other: '{n} points over' }, underBy: { one: '{n} point under', other: '{n} points under' },
      onTime: 'On time', changeAway: 'Change away dates', setAway: 'Set away dates',
      peopleHint: 'A fair share only counts the days each person was home, so time away never counts against anyone.',

      score_great: 'Very even', score_good: 'Fairly even', score_uneven: 'A bit uneven', score_lopsided: 'Lopsided',
      period: 'Period', period_week: 'This week', period_month: 'Last 4 weeks', period_quarter: 'Last 3 months',
      noHistory: 'Nothing done yet in this period', noHistoryHint: 'Tick chores off as they get done and you will see who did what here.',
      fairnessScore: 'Fairness score', choresDone: 'Chores done', skippedN: { one: '{n} skipped', other: '{n} skipped' },
      whoDidWhat: 'Who did what', fairShare: 'Fair share', shareHint: 'The line marks each person’s fair share of the points, given the days they were home.',
      last8Weeks: 'Points per week', biggestChores: 'Where the work went', timesN: { one: '{n} time', other: '{n} times' },
      history: 'History', historyHint: 'Remove anything logged by mistake', skipped: 'Skipped', removeEntry: 'Remove',
      removeEntryX: 'Remove “{chore}” from history', entryRemoved: '“{chore}” removed', deletedChore: 'Deleted chore',

      shareTitle: 'Chores for {range}', shareFooter: 'Planned with Chorely', shareIntro: 'Copy this and send it to your household.', copy: 'Copy', copied: 'Copied',
      general: 'General', theme: 'Theme', theme_system: 'Same as device', theme_light: 'Light', theme_dark: 'Dark',
      weekStarts: 'Week starts on', whoAmI: 'Who are you?', notSet: 'Not set',
      backup: 'Backup', backupHint: 'Save everything to a file, or restore it on another device.',
      exportData: 'Save a backup', importData: 'Restore a backup', importFailed: 'This file isn’t a Chorely backup.',
      replaceConfirm: 'Replace everything here with this?', restored: 'Backup restored',
      startOver: 'Start over', loadSample: 'Load the sample home', eraseAll: 'Erase everything',
      eraseConfirm: 'Erase all people, chores and history from this device?', erased: 'Everything erased',
      privacy: 'Your data stays on this device. Nothing is sent anywhere.',
      keys: 'Keys: N new chore, T today, W week, Esc close.',
      storageFull: 'Couldn’t save: the browser’s storage is full.',

      name: 'Name', colour: 'Colour',
      colour_coral: 'Coral', colour_teal: 'Teal', colour_violet: 'Violet', colour_amber: 'Amber', colour_green: 'Green', colour_blue: 'Blue', colour_pink: 'Pink', colour_slate: 'Slate',
      thisIsMe: 'This is me', thisIsMeHint: 'The Today tab counts your own chores.',
      awayDates: 'Away', awayHint: 'Going away? Chores skip this person on these days.', from: 'From', to: 'To', clearAway: 'Clear away dates',
      addPerson: 'Add person', removePerson: 'Remove person', needName: 'Enter a name.', nameTaken: 'Someone already has this name.',
      needBothDates: 'Enter both dates.', endBeforeStart: 'The end is before the start.',
      personAdded: '{name} added', personRemoved: '{name} removed',

      choreName: 'Chore', choreNamePh: 'For example: Clean the oven', room: 'Room', effort: 'Effort', effortHint: 'Used to share the work fairly.',
      effort_1: 'Quick', effort_2: 'Short', effort_3: 'Medium', effort_4: 'Long', effort_5: 'Big job', effortN: 'Effort {n} of 5',
      repeats: 'Repeats', sched_interval: 'Every few days', sched_weekly: 'On set days', sched_monthly: 'Monthly',
      howOften: 'How often', intervalHint: 'Counted from the last time it was done.', whichDays: 'Which days',
      dayOfMonth: 'Day of the month', domHint: 'In shorter months it falls on the last day.',
      firstTime: 'First time', nextTime: 'Next time', whoDoesIt: 'Who does it',
      mode_rotate: 'Take turns', mode_fair: 'Fairest pick', mode_fixed: 'Same person', mode_anyone: 'Anyone',
      modeHint_rotate: 'One after another, in order', modeHint_fair: 'Whoever has done the least lately',
      modeHint_fixed: 'Always the same person', modeHint_anyone: 'Not assigned. Whoever does it gets the points',
      whoTakesPart: 'Who takes part', whoAlways: 'Who', note: 'Note', notePh: 'Anything worth remembering, like where the supplies are',
      pauseChore: 'Pause this chore', pauseHint: 'It stays in the list but isn’t planned.',
      addChore: 'Add chore', deleteChore: 'Delete chore', editChore: 'Edit chore',
      pickADay: 'Pick at least one day.', pickAPerson: 'Pick at least one person.', needChoreName: 'Give the chore a name.', needDate: 'Enter a date.',
      choreAdded: '“{name}” added', choreDeleted: '“{name}” deleted',
      everyDay: 'Every day', everyWeek: 'Every week', everyNWeeks: { one: 'Every week', other: 'Every {n} weeks' },
      everyNDays: { one: 'Every day', other: 'Every {n} days' }, onDays: 'Every {days}', monthlyOn: 'Monthly, on day {d}',
      alwaysX: 'Always {name}', anyone: 'Anyone', dueToday: 'Today', dueTomorrow: 'Tomorrow',
      presetIntro: 'Tick the chores your home needs. Each starts with a usual rhythm you can change later.',
      allPresetsAdded: 'You already have every chore on the list. Add your own with New chore.',
      addSelected: 'Add selected', addNChores: { one: 'Add {n} chore', other: 'Add {n} chores' }, addedNChores: { one: 'Added {n} chore', other: 'Added {n} chores' },
      doneByX: '“{chore}” done by {name}', doneX: '“{chore}” done',
      whoDidIt: 'Who did it?', theirTurn: 'Their turn', didItYesterday: 'It was done yesterday',
      moveTomorrow: 'Move to tomorrow', moveTomorrowHint: 'Same person, one day later',
      skipThisTime: 'Skip this time', skipHint: 'Nobody does it now. It comes back next time.',
      movedX: '“{chore}” moved to tomorrow', skippedX: '“{chore}” skipped',

      preset_dishes: 'Wash the dishes', preset_cook: 'Cook dinner', preset_kitchenWipe: 'Wipe the kitchen', preset_trash: 'Take out the bins',
      preset_fridge: 'Clean the fridge', preset_vacuum: 'Vacuum', preset_mop: 'Mop the floors', preset_dust: 'Dust',
      preset_windows: 'Clean the windows', preset_bathroom: 'Clean the bathroom', preset_toilet: 'Clean the toilet', preset_sheets: 'Change the sheets',
      preset_laundry: 'Do the laundry', preset_ironing: 'Ironing', preset_plants: 'Water the plants', preset_yard: 'Tidy the garden or balcony',
      preset_feedPet: 'Feed the pet', preset_litter: 'Clean the litter box', preset_groceries: 'Food shopping', preset_bills: 'Pay the bills'
    },
    fr: {
      pageTitle: 'Chorely : les tâches ménagères, partagées équitablement',
      tagline: 'Les tâches de la maison, partagées équitablement',
      skipLink: 'Aller au contenu', sections: 'Sections', language: 'Langue', toggleTheme: 'Passer en clair ou en sombre', settings: 'Réglages',
      close: 'Fermer', cancel: 'Annuler', undo: 'Annuler', undone: 'Annulé', save: 'Enregistrer', saved: 'Enregistré',
      today: 'Aujourd’hui', week: 'Semaine', chores: 'Tâches', people: 'Personnes', fairness: 'Équité',

      emptyTitle: 'Partagez les tâches de la maison sans vous disputer',
      emptyHint: 'Ajoutez les personnes du foyer et les tâches qui reviennent sans cesse. Chorely calcule ce qui est à faire chaque jour et à qui c’est le tour, saute les absents et montre si chacun fait sa part.',
      setUpHome: 'Configurer votre foyer', trySample: 'Essayer avec un foyer d’exemple',
      pitch1: 'Les tâches reviennent toutes seules : tous les quelques jours, certains jours de la semaine ou une fois par mois',
      pitch2: 'Chacun son tour, ou bien la personne qui en a fait le moins ces derniers temps',
      pitch3: 'Absent quelques jours ? Vos tâches passent aux autres pendant ce temps',
      sampleLoaded: 'Foyer d’exemple ajouté avec trois semaines d’historique. Effacez-le quand vous voulez depuis les réglages.',
      setupIntro: 'Qui vit avec vous ? Ajoutez tous ceux qui participent, vous en premier. Vous pourrez changer cela plus tard.',
      personN: 'Personne {n}', yourName: 'Votre prénom', addAnother: '+ Ajouter une personne',
      pickStarters: 'Commencer avec ces tâches', starterHint: 'Chacune a un rythme et un effort habituels. Vous pourrez tout modifier ou en ajouter plus tard.',
      startPlanning: 'Commencer', needOnePerson: 'Ajoutez au moins un prénom.', homeReady: 'Votre foyer est prêt. Voici la journée.',

      leftToday: { one: 'Encore {n} tâche aujourd’hui', other: 'Encore {n} tâches aujourd’hui' },
      allDone: 'Tout est fait pour aujourd’hui', noChoresYet: 'Aucune tâche pour l’instant',
      allDoneHint: 'Plus rien à faire aujourd’hui. Profitez-en.', noChoresHint: 'Ajoutez les tâches qui reviennent et Chorely les planifiera.',
      lateCount: { one: 'Dont {n} en retard.', other: 'Dont {n} en retard.' },
      onTrack: 'Rien en retard. Bravo.', ringLabel: '{pct} des tâches du jour faites',
      addChoresTitle: 'Ajoutez vos tâches', addChoresHint: 'Choisissez parmi les tâches courantes avec un rythme raisonnable, ou créez les vôtres.',
      addFromList: 'Ajouter depuis la liste', newChore: 'Nouvelle tâche',
      showFor: 'Afficher les tâches de', everyone: 'Tout le monde',
      awayNow: '{name} est absent·e jusqu’au {date}. Ses tâches passent aux autres.',
      awaySoon: '{name} sera absent·e du {from} au {to}. Ses tâches passeront aux autres.',
      toDo: 'À faire', tapTick: 'Cochez quand c’est fait', markDoneX: 'Marquer « {chore} » comme fait', moreFor: 'Plus pour « {chore} »', more: 'Plus',
      lateN: { one: '{n} jour de retard', other: '{n} jours de retard' },
      nothingForX: 'Plus rien pour {name} aujourd’hui.',
      doneToday: 'Fait aujourd’hui', pointsN: { one: '{n} point', other: '{n} points' }, wasLate: 'en retard', notDone: 'Pas fait', notDoneX: 'Marquer « {chore} » comme pas fait',
      comingUp: 'À venir', seeWeek: 'Voir la semaine', tomorrow: 'Demain',

      prevWeek: 'Semaine précédente', nextWeek: 'Semaine suivante', thisWeek: 'Cette semaine', shareWeek: 'Partager la semaine', print: 'Imprimer',
      awayList: 'Absent·e : {names}', late: 'en retard', nothingDone: 'Rien de noté', free: 'Journée libre',
      weekLoad: 'Qui fait quoi cette semaine', done: 'Fait', planned: 'Prévu',
      pointsHint: 'Les points mesurent l’effort : 1 pour une tâche rapide, 5 pour une grosse.',

      choresN: { one: '{n} tâche', other: '{n} tâches' },
      monthlyLoad: 'Environ {n} points de ménage par mois, soit à peu près {each} par personne.',
      room_kitchen: 'Cuisine', room_bathroom: 'Salle de bain', room_living: 'Pièces à vivre', room_bedroom: 'Chambres', room_laundry: 'Linge',
      room_outdoor: 'Plantes et extérieur', room_pets: 'Animaux', room_errands: 'Courses et démarches', room_other: 'Autre',
      paused: 'En pause',

      editX: 'Modifier {name}', editPerson: 'Modifier la personne', me: 'Moi',
      openToday: { one: '{n} tâche aujourd’hui', other: '{n} tâches aujourd’hui' }, nothingToday: 'Rien à faire aujourd’hui',
      fixedN: { one: 'fait toujours {n} tâche', other: 'fait toujours {n} tâches' },
      awayUntil: 'Absent·e jusqu’au {date}', awayFromTo: 'Absent·e du {from} au {to}',
      last4Weeks: '4 dernières semaines', vsShare: 'Part équitable', aboutRight: 'Comme il faut',
      overBy: { one: '{n} point de plus', other: '{n} points de plus' }, underBy: { one: '{n} point de moins', other: '{n} points de moins' },
      onTime: 'À l’heure', changeAway: 'Modifier l’absence', setAway: 'Indiquer une absence',
      peopleHint: 'La part équitable ne compte que les jours où chacun était à la maison : une absence ne pénalise personne.',

      score_great: 'Très équilibré', score_good: 'Plutôt équilibré', score_uneven: 'Un peu déséquilibré', score_lopsided: 'Déséquilibré',
      period: 'Période', period_week: 'Cette semaine', period_month: '4 dernières semaines', period_quarter: '3 derniers mois',
      noHistory: 'Rien de fait sur cette période', noHistoryHint: 'Cochez les tâches au fur et à mesure et vous verrez ici qui a fait quoi.',
      fairnessScore: 'Score d’équité', choresDone: 'Tâches faites', skippedN: { one: '{n} sautée', other: '{n} sautées' },
      whoDidWhat: 'Qui a fait quoi', fairShare: 'Part équitable', shareHint: 'Le trait indique la part équitable de chacun, selon les jours passés à la maison.',
      last8Weeks: 'Points par semaine', biggestChores: 'Là où est passé le travail', timesN: { one: '{n} fois', other: '{n} fois' },
      history: 'Historique', historyHint: 'Retirez ce qui a été noté par erreur', skipped: 'Sautée', removeEntry: 'Retirer',
      removeEntryX: 'Retirer « {chore} » de l’historique', entryRemoved: '« {chore} » retiré', deletedChore: 'Tâche supprimée',

      shareTitle: 'Tâches du {range}', shareFooter: 'Planifié avec Chorely', shareIntro: 'Copiez ce texte et envoyez-le à votre foyer.', copy: 'Copier', copied: 'Copié',
      general: 'Général', theme: 'Thème', theme_system: 'Comme l’appareil', theme_light: 'Clair', theme_dark: 'Sombre',
      weekStarts: 'La semaine commence le', whoAmI: 'Qui êtes-vous ?', notSet: 'Non défini',
      backup: 'Sauvegarde', backupHint: 'Enregistrez tout dans un fichier, ou restaurez-le sur un autre appareil.',
      exportData: 'Enregistrer une sauvegarde', importData: 'Restaurer une sauvegarde', importFailed: 'Ce fichier n’est pas une sauvegarde Chorely.',
      replaceConfirm: 'Remplacer tout ce qui est ici par ceci ?', restored: 'Sauvegarde restaurée',
      startOver: 'Recommencer', loadSample: 'Charger le foyer d’exemple', eraseAll: 'Tout effacer',
      eraseConfirm: 'Effacer toutes les personnes, tâches et l’historique de cet appareil ?', erased: 'Tout est effacé',
      privacy: 'Vos données restent sur cet appareil. Rien n’est envoyé.',
      keys: 'Touches : N nouvelle tâche, T aujourd’hui, W semaine, Échap fermer.',
      storageFull: 'Impossible d’enregistrer : le stockage du navigateur est plein.',

      name: 'Prénom', colour: 'Couleur',
      colour_coral: 'Corail', colour_teal: 'Bleu canard', colour_violet: 'Violet', colour_amber: 'Ambre', colour_green: 'Vert', colour_blue: 'Bleu', colour_pink: 'Rose', colour_slate: 'Ardoise',
      thisIsMe: 'C’est moi', thisIsMeHint: 'L’onglet Aujourd’hui compte vos propres tâches.',
      awayDates: 'Absence', awayHint: 'Vous partez ? Les tâches sautent cette personne pendant ces jours.', from: 'Du', to: 'Au', clearAway: 'Effacer l’absence',
      addPerson: 'Ajouter une personne', removePerson: 'Retirer la personne', needName: 'Saisissez un prénom.', nameTaken: 'Quelqu’un porte déjà ce prénom.',
      needBothDates: 'Saisissez les deux dates.', endBeforeStart: 'La fin est avant le début.',
      personAdded: '{name} ajouté·e', personRemoved: '{name} retiré·e',

      choreName: 'Tâche', choreNamePh: 'Par exemple : nettoyer le four', room: 'Pièce', effort: 'Effort', effortHint: 'Sert à répartir le travail équitablement.',
      effort_1: 'Rapide', effort_2: 'Court', effort_3: 'Moyen', effort_4: 'Long', effort_5: 'Gros travail', effortN: 'Effort {n} sur 5',
      repeats: 'Se répète', sched_interval: 'Tous les quelques jours', sched_weekly: 'Certains jours', sched_monthly: 'Chaque mois',
      howOften: 'Fréquence', intervalHint: 'Compté à partir de la dernière fois.', whichDays: 'Quels jours',
      dayOfMonth: 'Jour du mois', domHint: 'Les mois plus courts, ce sera le dernier jour.',
      firstTime: 'Première fois', nextTime: 'Prochaine fois', whoDoesIt: 'Qui s’en charge',
      mode_rotate: 'Chacun son tour', mode_fair: 'Le plus équitable', mode_fixed: 'Toujours la même personne', mode_anyone: 'N’importe qui',
      modeHint_rotate: 'L’un après l’autre, dans l’ordre', modeHint_fair: 'Celui ou celle qui en a fait le moins ces derniers temps',
      modeHint_fixed: 'Toujours la même personne', modeHint_anyone: 'Personne de désigné. Celui qui le fait gagne les points',
      whoTakesPart: 'Qui participe', whoAlways: 'Qui', note: 'Note', notePh: 'Ce qui est bon à savoir, comme où sont les produits',
      pauseChore: 'Mettre cette tâche en pause', pauseHint: 'Elle reste dans la liste mais n’est plus planifiée.',
      addChore: 'Ajouter la tâche', deleteChore: 'Supprimer la tâche', editChore: 'Modifier la tâche',
      pickADay: 'Choisissez au moins un jour.', pickAPerson: 'Choisissez au moins une personne.', needChoreName: 'Donnez un nom à la tâche.', needDate: 'Saisissez une date.',
      choreAdded: '« {name} » ajoutée', choreDeleted: '« {name} » supprimée',
      everyDay: 'Tous les jours', everyWeek: 'Toutes les semaines', everyNWeeks: { one: 'Toutes les semaines', other: 'Toutes les {n} semaines' },
      everyNDays: { one: 'Tous les jours', other: 'Tous les {n} jours' }, onDays: 'Chaque {days}', monthlyOn: 'Chaque mois, le {d}',
      alwaysX: 'Toujours {name}', anyone: 'N’importe qui', dueToday: 'Aujourd’hui', dueTomorrow: 'Demain',
      presetIntro: 'Cochez les tâches dont votre foyer a besoin. Chacune démarre avec un rythme habituel que vous pourrez changer.',
      allPresetsAdded: 'Vous avez déjà toutes les tâches de la liste. Ajoutez les vôtres avec Nouvelle tâche.',
      addSelected: 'Ajouter la sélection', addNChores: { one: 'Ajouter {n} tâche', other: 'Ajouter {n} tâches' }, addedNChores: { one: '{n} tâche ajoutée', other: '{n} tâches ajoutées' },
      doneByX: '« {chore} » fait par {name}', doneX: '« {chore} » fait',
      whoDidIt: 'Qui l’a fait ?', theirTurn: 'Son tour', didItYesterday: 'C’était fait hier',
      moveTomorrow: 'Reporter à demain', moveTomorrowHint: 'Même personne, un jour plus tard',
      skipThisTime: 'Sauter cette fois', skipHint: 'Personne ne le fait maintenant. La tâche reviendra la prochaine fois.',
      movedX: '« {chore} » reporté à demain', skippedX: '« {chore} » sauté',

      preset_dishes: 'Faire la vaisselle', preset_cook: 'Préparer le dîner', preset_kitchenWipe: 'Nettoyer la cuisine', preset_trash: 'Sortir les poubelles',
      preset_fridge: 'Nettoyer le frigo', preset_vacuum: 'Passer l’aspirateur', preset_mop: 'Laver les sols', preset_dust: 'Faire la poussière',
      preset_windows: 'Laver les vitres', preset_bathroom: 'Nettoyer la salle de bain', preset_toilet: 'Nettoyer les toilettes', preset_sheets: 'Changer les draps',
      preset_laundry: 'Faire la lessive', preset_ironing: 'Repassage', preset_plants: 'Arroser les plantes', preset_yard: 'Ranger le jardin ou le balcon',
      preset_feedPet: 'Nourrir l’animal', preset_litter: 'Nettoyer la litière', preset_groceries: 'Faire les courses', preset_bills: 'Payer les factures'
    },
    ar: {
      pageTitle: 'Chorely: أعمال البيت، مقسّمة بعدل',
      tagline: 'أعمال البيت، مقسّمة بعدل',
      skipLink: 'الانتقال إلى المحتوى', sections: 'الأقسام', language: 'اللغة', toggleTheme: 'التبديل بين الفاتح والداكن', settings: 'الإعدادات',
      close: 'إغلاق', cancel: 'إلغاء', undo: 'تراجع', undone: 'تم التراجع', save: 'حفظ', saved: 'تم الحفظ',
      today: 'اليوم', week: 'الأسبوع', chores: 'المهام', people: 'الأشخاص', fairness: 'العدل',

      emptyTitle: 'قسّموا أعمال البيت دون خلافات',
      emptyHint: 'أضف أفراد البيت والمهام التي تتكرر. يحسب Chorely ما يجب فعله كل يوم ودور من، ويتخطى الغائبين، ويُظهر إن كان كل واحد يقوم بنصيبه.',
      setUpHome: 'جهّز بيتك', trySample: 'جرّب ببيت نموذجي',
      pitch1: 'المهام تتكرر وحدها: كل بضعة أيام، أو في أيام محددة من الأسبوع، أو مرة في الشهر',
      pitch2: 'الأدوار تتناوب، أو تذهب لمن قام بأقل قدر مؤخرًا',
      pitch3: 'مسافر لبضعة أيام؟ تنتقل مهامك إلى الآخرين أثناء غيابك',
      sampleLoaded: 'أُضيف بيت نموذجي فيه سجل ثلاثة أسابيع. يمكنك مسحه متى شئت من الإعدادات.',
      setupIntro: 'من يعيش معك؟ أضف كل من يساعد، وابدأ بنفسك. يمكنك تغيير ذلك لاحقًا.',
      personN: 'الشخص {n}', yourName: 'اسمك', addAnother: '+ إضافة شخص آخر',
      pickStarters: 'ابدأ بهذه المهام', starterHint: 'لكل مهمة وتيرة وجهد معتادان. يمكنك تعديل أي منها أو إضافة المزيد لاحقًا.',
      startPlanning: 'ابدأ التخطيط', needOnePerson: 'أضف اسمًا واحدًا على الأقل.', homeReady: 'بيتك جاهز. هذا يومك.',

      leftToday: { zero: 'لا مهام متبقية اليوم', one: 'بقيت مهمة واحدة اليوم', two: 'بقيت مهمتان اليوم', few: 'بقيت {n} مهام اليوم', many: 'بقيت {n} مهمة اليوم', other: 'بقيت {n} مهمة اليوم' },
      allDone: 'أُنجز كل شيء اليوم', noChoresYet: 'لا مهام بعد',
      allDoneHint: 'لا شيء آخر مطلوب اليوم. استمتع بوقتك.', noChoresHint: 'أضف المهام التي تتكرر وسيخطط لها Chorely.',
      lateCount: { zero: 'لا شيء متأخر.', one: 'منها مهمة متأخرة.', two: 'منها مهمتان متأخرتان.', few: 'منها {n} مهام متأخرة.', many: 'منها {n} مهمة متأخرة.', other: 'منها {n} مهمة متأخرة.' },
      onTrack: 'لا شيء متأخر. أحسنتم.', ringLabel: 'أُنجز {pct} من مهام اليوم',
      addChoresTitle: 'أضف مهامك', addChoresHint: 'اختر من المهام اليومية بوتيرة معقولة، أو أنشئ مهامك الخاصة.',
      addFromList: 'إضافة من القائمة', newChore: 'مهمة جديدة',
      showFor: 'عرض مهام', everyone: 'الجميع',
      awayNow: '{name} غائب حتى {date}. تنتقل مهامه إلى الآخرين.',
      awaySoon: '{name} سيغيب من {from} إلى {to}. ستنتقل مهامه إلى الآخرين حينها.',
      toDo: 'للقيام به', tapTick: 'ضع علامة عند الإنجاز', markDoneX: 'وضع علامة على «{chore}» كمنجزة', moreFor: 'المزيد لـ«{chore}»', more: 'المزيد',
      lateN: { zero: 'في موعدها', one: 'متأخرة يومًا واحدًا', two: 'متأخرة يومين', few: 'متأخرة {n} أيام', many: 'متأخرة {n} يومًا', other: 'متأخرة {n} يوم' },
      nothingForX: 'لم يبق شيء لـ{name} اليوم.',
      doneToday: 'أُنجز اليوم', pointsN: { zero: 'لا نقاط', one: 'نقطة واحدة', two: 'نقطتان', few: '{n} نقاط', many: '{n} نقطة', other: '{n} نقطة' }, wasLate: 'متأخرة', notDone: 'لم تُنجز', notDoneX: 'وضع علامة على «{chore}» كغير منجزة',
      comingUp: 'قريبًا', seeWeek: 'عرض الأسبوع', tomorrow: 'غدًا',

      prevWeek: 'الأسبوع السابق', nextWeek: 'الأسبوع التالي', thisWeek: 'هذا الأسبوع', shareWeek: 'مشاركة الأسبوع', print: 'طباعة',
      awayList: 'غائب: {names}', late: 'متأخرة', nothingDone: 'لم يُسجَّل شيء', free: 'يوم حر',
      weekLoad: 'من يفعل ماذا هذا الأسبوع', done: 'منجز', planned: 'مخطط',
      pointsHint: 'النقاط تقيس الجهد: المهمة السريعة نقطة واحدة، والكبيرة خمس نقاط.',

      choresN: { zero: 'لا مهام', one: 'مهمة واحدة', two: 'مهمتان', few: '{n} مهام', many: '{n} مهمة', other: '{n} مهمة' },
      monthlyLoad: 'نحو {n} نقطة من أعمال البيت في الشهر، أي قرابة {each} لكل شخص.',
      room_kitchen: 'المطبخ', room_bathroom: 'الحمّام', room_living: 'غرف المعيشة', room_bedroom: 'غرف النوم', room_laundry: 'الغسيل',
      room_outdoor: 'النباتات والخارج', room_pets: 'الحيوانات الأليفة', room_errands: 'المشتريات والمشاوير', room_other: 'أخرى',
      paused: 'متوقفة',

      editX: 'تعديل {name}', editPerson: 'تعديل الشخص', me: 'أنا',
      openToday: { zero: 'لا مهام اليوم', one: 'مهمة واحدة اليوم', two: 'مهمتان اليوم', few: '{n} مهام اليوم', many: '{n} مهمة اليوم', other: '{n} مهمة اليوم' }, nothingToday: 'لا شيء مطلوب اليوم',
      fixedN: { zero: 'لا مهام ثابتة', one: 'يقوم دائمًا بمهمة واحدة', two: 'يقوم دائمًا بمهمتين', few: 'يقوم دائمًا بـ{n} مهام', many: 'يقوم دائمًا بـ{n} مهمة', other: 'يقوم دائمًا بـ{n} مهمة' },
      awayUntil: 'غائب حتى {date}', awayFromTo: 'غائب من {from} إلى {to}',
      last4Weeks: 'آخر 4 أسابيع', vsShare: 'النصيب العادل', aboutRight: 'في الحدود',
      overBy: { zero: 'لا زيادة', one: 'زيادة نقطة واحدة', two: 'زيادة نقطتين', few: 'زيادة {n} نقاط', many: 'زيادة {n} نقطة', other: 'زيادة {n} نقطة' },
      underBy: { zero: 'لا نقص', one: 'نقص نقطة واحدة', two: 'نقص نقطتين', few: 'نقص {n} نقاط', many: 'نقص {n} نقطة', other: 'نقص {n} نقطة' },
      onTime: 'في الموعد', changeAway: 'تغيير أيام الغياب', setAway: 'تحديد أيام الغياب',
      peopleHint: 'النصيب العادل يحسب فقط الأيام التي كان فيها كل شخص في البيت، فالغياب لا يُحسب على أحد.',

      score_great: 'متوازن جدًا', score_good: 'متوازن تقريبًا', score_uneven: 'غير متوازن قليلًا', score_lopsided: 'غير متوازن',
      period: 'الفترة', period_week: 'هذا الأسبوع', period_month: 'آخر 4 أسابيع', period_quarter: 'آخر 3 أشهر',
      noHistory: 'لم يُنجز شيء في هذه الفترة بعد', noHistoryHint: 'ضع علامة على المهام عند إنجازها وسترى هنا من فعل ماذا.',
      fairnessScore: 'مؤشر العدل', choresDone: 'المهام المنجزة', skippedN: { zero: 'لا شيء متخطّى', one: 'مهمة متخطّاة', two: 'مهمتان متخطّاتان', few: '{n} مهام متخطّاة', many: '{n} مهمة متخطّاة', other: '{n} مهمة متخطّاة' },
      whoDidWhat: 'من فعل ماذا', fairShare: 'النصيب العادل', shareHint: 'يشير الخط إلى النصيب العادل لكل شخص من النقاط، حسب الأيام التي قضاها في البيت.',
      last8Weeks: 'النقاط في كل أسبوع', biggestChores: 'أين ذهب الجهد', timesN: { zero: 'ولا مرة', one: 'مرة واحدة', two: 'مرتان', few: '{n} مرات', many: '{n} مرة', other: '{n} مرة' },
      history: 'السجل', historyHint: 'احذف ما سُجّل بالخطأ', skipped: 'متخطّاة', removeEntry: 'حذف',
      removeEntryX: 'حذف «{chore}» من السجل', entryRemoved: 'حُذفت «{chore}»', deletedChore: 'مهمة محذوفة',

      shareTitle: 'مهام {range}', shareFooter: 'خُطّط لها بـChorely', shareIntro: 'انسخ هذا النص وأرسله لأهل البيت.', copy: 'نسخ', copied: 'تم النسخ',
      general: 'عام', theme: 'المظهر', theme_system: 'مثل الجهاز', theme_light: 'فاتح', theme_dark: 'داكن',
      weekStarts: 'يبدأ الأسبوع يوم', whoAmI: 'من أنت؟', notSet: 'غير محدد',
      backup: 'نسخة احتياطية', backupHint: 'احفظ كل شيء في ملف، أو استعده على جهاز آخر.',
      exportData: 'حفظ نسخة احتياطية', importData: 'استعادة نسخة احتياطية', importFailed: 'هذا الملف ليس نسخة احتياطية من Chorely.',
      replaceConfirm: 'استبدال كل ما هنا بهذا؟', restored: 'تمت استعادة النسخة الاحتياطية',
      startOver: 'البدء من جديد', loadSample: 'تحميل البيت النموذجي', eraseAll: 'مسح كل شيء',
      eraseConfirm: 'مسح كل الأشخاص والمهام والسجل من هذا الجهاز؟', erased: 'تم مسح كل شيء',
      privacy: 'بياناتك تبقى على هذا الجهاز. لا يُرسل أي شيء.',
      keys: 'المفاتيح: N مهمة جديدة، T اليوم، W الأسبوع، Esc إغلاق.',
      storageFull: 'تعذّر الحفظ: مساحة التخزين في المتصفح ممتلئة.',

      name: 'الاسم', colour: 'اللون',
      colour_coral: 'مرجاني', colour_teal: 'أزرق مخضر', colour_violet: 'بنفسجي', colour_amber: 'كهرماني', colour_green: 'أخضر', colour_blue: 'أزرق', colour_pink: 'وردي', colour_slate: 'رمادي',
      thisIsMe: 'هذا أنا', thisIsMeHint: 'يحسب تبويب اليوم مهامك أنت.',
      awayDates: 'الغياب', awayHint: 'مسافر؟ تتخطى المهام هذا الشخص في هذه الأيام.', from: 'من', to: 'إلى', clearAway: 'مسح أيام الغياب',
      addPerson: 'إضافة شخص', removePerson: 'إزالة الشخص', needName: 'اكتب اسمًا.', nameTaken: 'هذا الاسم مستخدم بالفعل.',
      needBothDates: 'اكتب التاريخين.', endBeforeStart: 'النهاية قبل البداية.',
      personAdded: 'أُضيف {name}', personRemoved: 'أُزيل {name}',

      choreName: 'المهمة', choreNamePh: 'مثلًا: تنظيف الفرن', room: 'المكان', effort: 'الجهد', effortHint: 'يُستعمل لتقسيم العمل بعدل.',
      effort_1: 'سريعة', effort_2: 'قصيرة', effort_3: 'متوسطة', effort_4: 'طويلة', effort_5: 'عمل كبير', effortN: 'الجهد {n} من 5',
      repeats: 'التكرار', sched_interval: 'كل بضعة أيام', sched_weekly: 'أيام محددة', sched_monthly: 'شهريًا',
      howOften: 'كم مرة', intervalHint: 'يُحسب من آخر مرة أُنجزت فيها.', whichDays: 'أي أيام',
      dayOfMonth: 'يوم الشهر', domHint: 'في الأشهر الأقصر تكون في آخر يوم.',
      firstTime: 'أول مرة', nextTime: 'المرة القادمة', whoDoesIt: 'من يقوم بها',
      mode_rotate: 'بالتناوب', mode_fair: 'الاختيار الأعدل', mode_fixed: 'الشخص نفسه', mode_anyone: 'أي أحد',
      modeHint_rotate: 'واحد بعد الآخر، بالترتيب', modeHint_fair: 'من قام بأقل قدر مؤخرًا',
      modeHint_fixed: 'دائمًا الشخص نفسه', modeHint_anyone: 'بلا تعيين. من يقوم بها يأخذ النقاط',
      whoTakesPart: 'من يشارك', whoAlways: 'من', note: 'ملاحظة', notePh: 'ما يستحق التذكر، مثل مكان مواد التنظيف',
      pauseChore: 'إيقاف هذه المهمة مؤقتًا', pauseHint: 'تبقى في القائمة لكن لا يُخطَّط لها.',
      addChore: 'إضافة المهمة', deleteChore: 'حذف المهمة', editChore: 'تعديل المهمة',
      pickADay: 'اختر يومًا واحدًا على الأقل.', pickAPerson: 'اختر شخصًا واحدًا على الأقل.', needChoreName: 'أعط المهمة اسمًا.', needDate: 'اكتب تاريخًا.',
      choreAdded: 'أُضيفت «{name}»', choreDeleted: 'حُذفت «{name}»',
      everyDay: 'كل يوم', everyWeek: 'كل أسبوع',
      everyNWeeks: { zero: 'كل أسبوع', one: 'كل أسبوع', two: 'كل أسبوعين', few: 'كل {n} أسابيع', many: 'كل {n} أسبوعًا', other: 'كل {n} أسبوع' },
      everyNDays: { zero: 'كل يوم', one: 'كل يوم', two: 'كل يومين', few: 'كل {n} أيام', many: 'كل {n} يومًا', other: 'كل {n} يوم' },
      onDays: 'كل {days}', monthlyOn: 'شهريًا، يوم {d}',
      alwaysX: 'دائمًا {name}', anyone: 'أي أحد', dueToday: 'اليوم', dueTomorrow: 'غدًا',
      presetIntro: 'ضع علامة على المهام التي يحتاجها بيتك. تبدأ كل واحدة بوتيرة معتادة يمكنك تغييرها لاحقًا.',
      allPresetsAdded: 'لديك كل مهام القائمة. أضف مهامك الخاصة من «مهمة جديدة».',
      addSelected: 'إضافة المحدد',
      addNChores: { zero: 'إضافة', one: 'إضافة مهمة واحدة', two: 'إضافة مهمتين', few: 'إضافة {n} مهام', many: 'إضافة {n} مهمة', other: 'إضافة {n} مهمة' },
      addedNChores: { zero: 'لم تُضف أي مهمة', one: 'أُضيفت مهمة واحدة', two: 'أُضيفت مهمتان', few: 'أُضيفت {n} مهام', many: 'أُضيفت {n} مهمة', other: 'أُضيفت {n} مهمة' },
      doneByX: 'أنجز {name} «{chore}»', doneX: 'أُنجزت «{chore}»',
      whoDidIt: 'من قام بها؟', theirTurn: 'دوره', didItYesterday: 'أُنجزت أمس',
      moveTomorrow: 'تأجيل إلى الغد', moveTomorrowHint: 'الشخص نفسه، بعد يوم',
      skipThisTime: 'تخطّي هذه المرة', skipHint: 'لا أحد يقوم بها الآن. تعود في المرة القادمة.',
      movedX: 'أُجّلت «{chore}» إلى الغد', skippedX: 'تُخطّيت «{chore}»',

      preset_dishes: 'غسل الأواني', preset_cook: 'تحضير العشاء', preset_kitchenWipe: 'تنظيف المطبخ', preset_trash: 'إخراج القمامة',
      preset_fridge: 'تنظيف الثلاجة', preset_vacuum: 'الكنس بالمكنسة الكهربائية', preset_mop: 'مسح الأرضيات', preset_dust: 'إزالة الغبار',
      preset_windows: 'تنظيف النوافذ', preset_bathroom: 'تنظيف الحمّام', preset_toilet: 'تنظيف المرحاض', preset_sheets: 'تغيير الأغطية',
      preset_laundry: 'غسل الملابس', preset_ironing: 'الكيّ', preset_plants: 'سقي النباتات', preset_yard: 'ترتيب الحديقة أو الشرفة',
      preset_feedPet: 'إطعام الحيوان الأليف', preset_litter: 'تنظيف صندوق الفضلات', preset_groceries: 'شراء المؤونة', preset_bills: 'دفع الفواتير'
    }
  };

  var rules = {};
  function plural(lang, n) {
    try {
      rules[lang] = rules[lang] || new Intl.PluralRules(LANGS[lang].locale);
      return rules[lang].select(n);
    } catch (e) { return n === 1 ? 'one' : 'other'; }
  }

  function t(lang, key, params) {
    var table = STRINGS[lang] || STRINGS.en;
    var v = table[key];
    if (v === undefined) v = STRINGS.en[key];
    if (v === undefined) return key;
    if (typeof v === 'object') {
      var n = params && typeof params.n === 'number' ? params.n : 0;
      var form = plural(STRINGS[lang] ? lang : 'en', n);
      v = v[form] || v.other;
    }
    if (params) {
      v = v.replace(/\{(\w+)\}/g, function (m, k) { return params[k] !== undefined ? String(params[k]) : m; });
    }
    return v;
  }

  // The usual first day of the week: Saturday in Algeria and much of the Arab world, Monday in Europe.
  function weekStartFor(lang) { return lang === 'ar' ? 6 : 1; }

  // Names for the sample home, so it reads naturally in each language.
  function sampleNames(lang) { return lang === 'ar' ? ['أمينة', 'ياسين', 'لينا'] : ['Amina', 'Yacine', 'Lina']; }

  return { LANGS: LANGS, STRINGS: STRINGS, t: t, plural: plural, weekStartFor: weekStartFor, sampleNames: sampleNames };
});

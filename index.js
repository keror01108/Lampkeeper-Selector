export const manifest = {
  "id": "lk-selector",
  "name": "등불지기 제작도감",
  "version": "1.2.2",
  "author": "Lampkeeper",
  "description": "제작 요청을 분석해 함수별 호환성을 판정하고 도감 자료를 등불지기에 첨부합니다."
};

const registry = {"sources":{"DL":{"repository":"geminibug2026/DreamLand","commit":"6b01338d4eb7d3402d3aeebaedfbed3dd7e6d136"},"TH":{"repository":"N0VI028/JS-Slash-Runner","commit":"9ae1ea4f1f9800ed559fe16b03b9d5045d9d4070"},"PT":{"repository":"zonde306/ST-Prompt-Template","commit":"49bc7edb87fa41f2283d5eec31c91a73ce9338dd"}},"rows":[{"name":"playAudio","kind":"th","ref":"@types/function/audio.d.ts#L29","dl":"vendor/th-more.js#L154","host":276},{"name":"pauseAudio","kind":"th","ref":"@types/function/audio.d.ts#L36","dl":"vendor/th-more.js#L154","host":277},{"name":"getAudioList","kind":"th","ref":"@types/function/audio.d.ts#L44","dl":"vendor/th-more.js#L154","host":278},{"name":"replaceAudioList","kind":"th","ref":"@types/function/audio.d.ts#L52","dl":"vendor/th-more.js#L155","host":279},{"name":"appendAudioList","kind":"th","ref":"@types/function/audio.d.ts#L60","dl":"vendor/th-more.js#L155","host":280},{"name":"getAudioSettings","kind":"th","ref":"@types/function/audio.d.ts#L85","dl":"vendor/th-more.js#L156","host":281},{"name":"setAudioSettings","kind":"th","ref":"@types/function/audio.d.ts#L105","dl":"vendor/th-more.js#L156","host":282},{"name":"getCurrentAudio","kind":"th","ref":"@types/function/audio.d.ts#L128","dl":"vendor/th-more.js#L157","host":283},{"name":"getCharacterNames","kind":"th","ref":"@types/function/character.d.ts#L26","dl":"vendor/th-more.js#L136","host":289},{"name":"getCharacterIds","kind":"th","ref":"@types/function/character.d.ts#L33","dl":"vendor/th-more.js#L136","host":290},{"name":"getCurrentCharacterName","kind":"th","ref":"@types/function/character.d.ts#L40","dl":"vendor/th-more.js#L137","host":291},{"name":"getCurrentCharacterId","kind":"th","ref":"@types/function/character.d.ts#L47","dl":"vendor/th-more.js#L137","host":292},{"name":"createCharacter","kind":"th","ref":"@types/function/character.d.ts#L59","dl":"vendor/th-more.js#L138","host":293},{"name":"createOrReplaceCharacter","kind":"th","ref":"@types/function/character.d.ts#L76","dl":"vendor/th-more.js#L138","host":294},{"name":"deleteCharacter","kind":"th","ref":"@types/function/character.d.ts#L91","dl":"vendor/th-more.js#L138","host":295},{"name":"getCharacter","kind":"th","ref":"@types/function/character.d.ts#L105","dl":"vendor/th-more.js#L138","host":296},{"name":"replaceCharacter","kind":"th","ref":"@types/function/character.d.ts#L143","dl":"vendor/th-more.js#L138","host":297},{"name":"updateCharacterWith","kind":"th","ref":"@types/function/character.d.ts#L185","dl":"vendor/th-more.js#L138","host":298},{"name":"getChatMessages","kind":"th","ref":"src/function/chat_message.ts#L71","dl":"vendor/th-shim.js#L189","host":301},{"name":"setChatMessages","kind":"th","ref":"@types/function/chat_message.d.ts#L150","dl":"vendor/th-shim.js#L189","host":302},{"name":"createChatMessages","kind":"th","ref":"@types/function/chat_message.d.ts#L188","dl":"vendor/th-shim.js#L189","host":304},{"name":"deleteChatMessages","kind":"th","ref":"@types/function/chat_message.d.ts#L208","dl":"vendor/th-shim.js#L189","host":305},{"name":"rotateChatMessages","kind":"th","ref":"@types/function/chat_message.d.ts#L229","dl":"vendor/th-more.js#L160","host":306},{"name":"retrieveDisplayedMessage","kind":"th","ref":"@types/function/displayed_message.d.ts#L21","dl":"vendor/th-more.js#L161","host":310},{"name":"formatAsDisplayedMessage","kind":"th","ref":"@types/function/displayed_message.d.ts#L46","dl":"vendor/th-more.js#L160","host":309},{"name":"refreshOneMessage","kind":"th","ref":"@types/function/displayed_message.d.ts#L70","dl":"vendor/th-more.js#L160","host":311},{"name":"isAdmin","kind":"th","ref":"@types/function/extension.d.ts#L2","dl":"vendor/th-more.js#L167","host":318},{"name":"getTavernHelperExtensionId","kind":"th","ref":"@types/function/extension.d.ts#L5","dl":"vendor/th-more.js#L167","host":319},{"name":"getExtensionType","kind":"th","ref":"@types/function/extension.d.ts#L15","dl":"vendor/th-more.js#L168","host":320},{"name":"getExtensionInstallationInfo","kind":"th","ref":"@types/function/extension.d.ts#L29","dl":"vendor/th-more.js#L169","host":0},{"name":"isInstalledExtension","kind":"th","ref":"@types/function/extension.d.ts#L40","dl":"vendor/th-more.js#L168","host":322},{"name":"installExtension","kind":"th","ref":"@types/function/extension.d.ts#L59","dl":"vendor/th-more.js#L169","host":323},{"name":"uninstallExtension","kind":"th","ref":"@types/function/extension.d.ts#L74","dl":"vendor/th-more.js#L169","host":324},{"name":"reinstallExtension","kind":"th","ref":"@types/function/extension.d.ts#L89","dl":"vendor/th-more.js#L169","host":325},{"name":"updateExtension","kind":"th","ref":"@types/function/extension.d.ts#L104","dl":"vendor/th-more.js#L169","host":326},{"name":"getTavernFile","kind":"th","ref":"@types/function/file.d.ts#L10","dl":"vendor/th-more.js#L170","host":329},{"name":"uploadTavernFile","kind":"th","ref":"@types/function/file.d.ts#L26","dl":"vendor/th-more.js#L170","host":330},{"name":"deleteTavernFile","kind":"th","ref":"@types/function/file.d.ts#L41","dl":"vendor/th-more.js#L170","host":331},{"name":"getProxyPresetNames","kind":"th","ref":"src/function/generate/index.ts#L39","dl":"vendor/th-more.js#L150","host":347},{"name":"generate","kind":"th","ref":"@types/function/generate.d.ts#L154","dl":"vendor/th-shim.js#L195","host":348},{"name":"generateRaw","kind":"th","ref":"@types/function/generate.d.ts#L212","dl":"vendor/th-shim.js#L195","host":349},{"name":"getModelList","kind":"th","ref":"src/function/generate/index.ts#L43","dl":"src/th/index.tsx#L20","host":346},{"name":"stopGenerationById","kind":"th","ref":"@types/function/generate.d.ts#L235","dl":"vendor/th-more.js#L151","host":350},{"name":"stopAllGeneration","kind":"th","ref":"@types/function/generate.d.ts#L242","dl":"vendor/th-more.js#L151","host":351},{"name":"initializeGlobal","kind":"th","ref":"@types/function/global.d.ts#L14","dl":"vendor/th-shim.js#L197","host":354},{"name":"waitGlobalInitialized","kind":"th","ref":"@types/function/global.d.ts#L27","dl":"vendor/th-shim.js#L197","host":355},{"name":"importRawCharacter","kind":"th","ref":"@types/function/import_raw.d.ts#L12","dl":"vendor/th-more.js#L171","host":334},{"name":"importRawChat","kind":"th","ref":"@types/function/import_raw.d.ts#L27","dl":"vendor/th-more.js#L172","host":336},{"name":"importRawPreset","kind":"th","ref":"@types/function/import_raw.d.ts#L40","dl":"vendor/th-more.js#L172","host":335},{"name":"importRawWorldbook","kind":"th","ref":"@types/function/import_raw.d.ts#L53","dl":"vendor/th-more.js#L172","host":337},{"name":"importRawTavernRegex","kind":"th","ref":"@types/function/import_raw.d.ts#L66","dl":"vendor/th-more.js#L173","host":338},{"name":"injectPrompts","kind":"th","ref":"@types/function/inject.d.ts#L39","dl":"vendor/th-more.js#L152","host":341},{"name":"uninjectPrompts","kind":"th","ref":"@types/function/inject.d.ts#L46","dl":"vendor/th-more.js#L152","host":342},{"name":"getLorebookSettings","kind":"th","ref":"@types/function/lorebook.d.ts#L20","dl":"vendor/th-more.js#L123","host":368},{"name":"setLorebookSettings","kind":"th","ref":"@types/function/lorebook.d.ts#L22","dl":"vendor/th-more.js#L123","host":369},{"name":"getLorebooks","kind":"th","ref":"@types/function/lorebook.d.ts#L25","dl":"vendor/th-more.js#L124","host":372},{"name":"deleteLorebook","kind":"th","ref":"@types/function/lorebook.d.ts#L28","dl":"vendor/th-more.js#L126","host":373},{"name":"createLorebook","kind":"th","ref":"@types/function/lorebook.d.ts#L31","dl":"vendor/th-more.js#L126","host":374},{"name":"getCharLorebooks","kind":"th","ref":"@types/function/lorebook.d.ts#L46","dl":"vendor/th-more.js#L124","host":370},{"name":"getCurrentCharPrimaryLorebook","kind":"th","ref":"@types/function/lorebook.d.ts#L49","dl":"vendor/th-more.js#L125","host":375},{"name":"setCurrentCharLorebooks","kind":"th","ref":"@types/function/lorebook.d.ts#L52","dl":"vendor/th-more.js#L126","host":371},{"name":"getChatLorebook","kind":"th","ref":"@types/function/lorebook.d.ts#L55","dl":"vendor/th-more.js#L125","host":376},{"name":"setChatLorebook","kind":"th","ref":"@types/function/lorebook.d.ts#L58","dl":"vendor/th-more.js#L126","host":377},{"name":"getOrCreateChatLorebook","kind":"th","ref":"@types/function/lorebook.d.ts#L61","dl":"vendor/th-more.js#L126","host":378},{"name":"getLorebookEntries","kind":"th","ref":"@types/function/lorebook_entry.d.ts#L47","dl":"vendor/th-more.js#L127","host":358},{"name":"replaceLorebookEntries","kind":"th","ref":"@types/function/lorebook_entry.d.ts#L50","dl":"vendor/th-more.js#L127","host":359},{"name":"updateLorebookEntriesWith","kind":"th","ref":"@types/function/lorebook_entry.d.ts#L58","dl":"vendor/th-more.js#L127","host":360},{"name":"setLorebookEntries","kind":"th","ref":"@types/function/lorebook_entry.d.ts#L61","dl":"vendor/th-more.js#L127","host":361},{"name":"createLorebookEntries","kind":"th","ref":"@types/function/lorebook_entry.d.ts#L67","dl":"vendor/th-more.js#L128","host":362},{"name":"deleteLorebookEntries","kind":"th","ref":"@types/function/lorebook_entry.d.ts#L73","dl":"vendor/th-more.js#L128","host":364},{"name":"registerMacroLike","kind":"th","ref":"@types/function/macro_like.d.ts#L27","dl":"vendor/th-more.js#L152","host":418},{"name":"unregisterMacroLike","kind":"th","ref":"@types/function/macro_like.d.ts#L37","dl":"vendor/th-more.js#L152","host":419},{"name":"getPersonaNames","kind":"th","ref":"@types/function/persona.d.ts#L30","dl":"vendor/th-more.js#L141","host":398},{"name":"getPersonaIds","kind":"th","ref":"@types/function/persona.d.ts#L37","dl":"vendor/th-more.js#L141","host":399},{"name":"getCurrentPersonaName","kind":"th","ref":"@types/function/persona.d.ts#L44","dl":"vendor/th-more.js#L142","host":400},{"name":"getCurrentPersonaId","kind":"th","ref":"@types/function/persona.d.ts#L51","dl":"vendor/th-more.js#L142","host":401},{"name":"getPersonaAvatarPath","kind":"th","ref":"@types/function/persona.d.ts#L60","dl":"vendor/th-more.js#L143","host":402},{"name":"getPersona","kind":"th","ref":"@types/function/persona.d.ts#L71","dl":"vendor/th-more.js#L143","host":406},{"name":"createPersona","kind":"th","ref":"@types/function/persona.d.ts#L85","dl":"vendor/th-more.js#L144","host":403},{"name":"createOrReplacePersona","kind":"th","ref":"@types/function/persona.d.ts#L104","dl":"vendor/th-more.js#L144","host":404},{"name":"deletePersona","kind":"th","ref":"@types/function/persona.d.ts#L119","dl":"vendor/th-more.js#L144","host":405},{"name":"replacePersona","kind":"th","ref":"@types/function/persona.d.ts#L137","dl":"vendor/th-more.js#L144","host":407},{"name":"updatePersonaWith","kind":"th","ref":"@types/function/persona.d.ts#L164","dl":"vendor/th-more.js#L144","host":408},{"name":"isPresetNormalPrompt","kind":"th","ref":"@types/function/preset.d.ts#L139","dl":"vendor/th-more.js#L130","host":381},{"name":"isPresetSystemPrompt","kind":"th","ref":"@types/function/preset.d.ts#L140","dl":"vendor/th-more.js#L130","host":382},{"name":"isPresetPlaceholderPrompt","kind":"th","ref":"@types/function/preset.d.ts#L141","dl":"vendor/th-more.js#L130","host":383},{"name":"getPresetNames","kind":"th","ref":"@types/function/preset.d.ts#L150","dl":"vendor/th-more.js#L131","host":385},{"name":"getLoadedPresetName","kind":"th","ref":"@types/function/preset.d.ts#L161","dl":"vendor/th-more.js#L131","host":386},{"name":"loadPreset","kind":"th","ref":"@types/function/preset.d.ts#L169","dl":"vendor/th-more.js#L132","host":387},{"name":"getPreset","kind":"th","ref":"@types/function/preset.d.ts#L180","dl":"vendor/th-more.js#L133","host":392},{"name":"createPreset","kind":"th","ref":"@types/function/preset.d.ts#L192","dl":"vendor/th-more.js#L133","host":388},{"name":"createOrReplacePreset","kind":"th","ref":"@types/function/preset.d.ts#L204","dl":"vendor/th-more.js#L133","host":389},{"name":"deletePreset","kind":"th","ref":"@types/function/preset.d.ts#L217","dl":"vendor/th-more.js#L133","host":390},{"name":"renamePreset","kind":"th","ref":"@types/function/preset.d.ts#L227","dl":"vendor/th-more.js#L133","host":391},{"name":"replacePreset","kind":"th","ref":"@types/function/preset.d.ts#L276","dl":"vendor/th-more.js#L134","host":393},{"name":"updatePresetWith","kind":"th","ref":"@types/function/preset.d.ts#L332","dl":"vendor/th-more.js#L134","host":394},{"name":"setPreset","kind":"th","ref":"@types/function/preset.d.ts#L361","dl":"vendor/th-more.js#L134","host":395},{"name":"getCharData","kind":"th","ref":"@types/function/raw_character.d.ts#L99","dl":"vendor/th-shim.js#L196","host":412},{"name":"getCharAvatarPath","kind":"th","ref":"@types/function/raw_character.d.ts#L107","dl":"vendor/th-shim.js#L196","host":413},{"name":"getChatHistoryBrief","kind":"th","ref":"@types/function/raw_character.d.ts#L115","dl":"vendor/th-more.js#L139","host":414},{"name":"getChatHistoryDetail","kind":"th","ref":"@types/function/raw_character.d.ts#L126","dl":"vendor/th-more.js#L139","host":415},{"name":"getAllEnabledScriptButtons","kind":"th","ref":"@types/function/script.d.ts#L4","dl":"vendor/th-more.js#L164","host":422},{"name":"getScriptTrees","kind":"th","ref":"@types/function/script.d.ts#L51","dl":"vendor/th-more.js#L91","host":423},{"name":"replaceScriptTrees","kind":"th","ref":"@types/function/script.d.ts#L59","dl":"src/th/index.tsx#L20","host":424},{"name":"updateScriptTreesWith","kind":"th","ref":"@types/function/script.d.ts#L69","dl":"vendor/th-more.js#L91","host":425},{"name":"triggerSlash","kind":"th","ref":"@types/function/slash.d.ts#L29","dl":"vendor/th-shim.js#L188","host":428},{"name":"formatAsTavernRegexedString","kind":"th","ref":"@types/function/tavern_regex.d.ts#L23","dl":"vendor/th-more.js#L146","host":432},{"name":"isCharacterTavernRegexesEnabled","kind":"th","ref":"@types/function/tavern_regex.d.ts#L62","dl":"vendor/th-more.js#L146","host":433},{"name":"getTavernRegexes","kind":"th","ref":"@types/function/tavern_regex.d.ts#L87","dl":"vendor/th-more.js#L147","host":434},{"name":"replaceTavernRegexes","kind":"th","ref":"@types/function/tavern_regex.d.ts#L99","dl":"vendor/th-more.js#L147","host":435},{"name":"updateTavernRegexesWith","kind":"th","ref":"@types/function/tavern_regex.d.ts#L127","dl":"vendor/th-more.js#L147","host":436},{"name":"substitudeMacros","kind":"th","ref":"@types/function/util.d.ts#L11","dl":"vendor/th-shim.js#L195","host":439},{"name":"getLastMessageId","kind":"th","ref":"@types/function/util.d.ts#L18","dl":"vendor/th-shim.js#L190","host":440},{"name":"errorCatched","kind":"th","ref":"@types/function/util.d.ts#L33","dl":"vendor/th-shim.js#L195","host":441},{"name":"getMessageId","kind":"th","ref":"@types/function/util.d.ts#L43","dl":"vendor/th-shim.js#L190","host":442},{"name":"getVariables","kind":"th","ref":"src/function/variables.ts#L100","dl":"vendor/th-shim.js#L192","host":446},{"name":"replaceVariables","kind":"th","ref":"@types/function/variables.d.ts#L91","dl":"vendor/th-shim.js#L192","host":447},{"name":"updateVariablesWith","kind":"th","ref":"@types/function/variables.d.ts#L112","dl":"vendor/th-shim.js#L192","host":448},{"name":"insertOrAssignVariables","kind":"th","ref":"@types/function/variables.d.ts#L148","dl":"vendor/th-shim.js#L192","host":449},{"name":"insertVariables","kind":"th","ref":"@types/function/variables.d.ts#L165","dl":"vendor/th-shim.js#L192","host":451},{"name":"deleteVariable","kind":"th","ref":"@types/function/variables.d.ts#L182","dl":"vendor/th-shim.js#L192","host":450},{"name":"registerVariableSchema","kind":"th","ref":"src/function/variables.ts#L10","dl":"vendor/th-shim.js#L199","host":445},{"name":"getTavernHelperVersion","kind":"th","ref":"@types/function/version.d.ts#L4","dl":"vendor/th-shim.js#L198","host":454},{"name":"getTavernVersion","kind":"th","ref":"@types/function/version.d.ts#L9","dl":"vendor/th-shim.js#L198","host":458},{"name":"getWorldbookNames","kind":"th","ref":"@types/function/worldbook.d.ts#L6","dl":"vendor/th-more.js#L117","host":461},{"name":"getGlobalWorldbookNames","kind":"th","ref":"@types/function/worldbook.d.ts#L13","dl":"vendor/th-more.js#L117","host":462},{"name":"rebindGlobalWorldbooks","kind":"th","ref":"@types/function/worldbook.d.ts#L19","dl":"vendor/th-more.js#L119","host":463},{"name":"getCharWorldbookNames","kind":"th","ref":"@types/function/worldbook.d.ts#L32","dl":"vendor/th-more.js#L118","host":464},{"name":"rebindCharWorldbooks","kind":"th","ref":"@types/function/worldbook.d.ts#L39","dl":"vendor/th-more.js#L119","host":465},{"name":"getChatWorldbookName","kind":"th","ref":"@types/function/worldbook.d.ts#L48","dl":"vendor/th-more.js#L118","host":466},{"name":"rebindChatWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L55","dl":"vendor/th-more.js#L119","host":467},{"name":"getOrCreateChatWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L62","dl":"vendor/th-more.js#L119","host":468},{"name":"getWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L155","dl":"vendor/th-more.js#L120","host":472},{"name":"createWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L165","dl":"vendor/th-more.js#L120","host":469},{"name":"createOrReplaceWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L177","dl":"vendor/th-more.js#L120","host":470},{"name":"deleteWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L190","dl":"vendor/th-more.js#L120","host":471},{"name":"replaceWorldbook","kind":"th","ref":"@types/function/worldbook.d.ts#L226","dl":"vendor/th-more.js#L120","host":473},{"name":"updateWorldbookWith","kind":"th","ref":"@types/function/worldbook.d.ts#L263","dl":"vendor/th-more.js#L121","host":474},{"name":"createWorldbookEntries","kind":"th","ref":"@types/function/worldbook.d.ts#L285","dl":"vendor/th-more.js#L121","host":475},{"name":"deleteWorldbookEntries","kind":"th","ref":"@types/function/worldbook.d.ts#L307","dl":"vendor/th-more.js#L121","host":476},{"name":"eventOn","kind":"iframe","ref":"@types/iframe/event.d.ts#L42","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventOnButton","kind":"iframe","ref":"@types/iframe/event.d.ts#L45","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventMakeLast","kind":"iframe","ref":"@types/iframe/event.d.ts#L62","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventMakeFirst","kind":"iframe","ref":"@types/iframe/event.d.ts#L79","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventOnce","kind":"iframe","ref":"@types/iframe/event.d.ts#L96","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventEmit","kind":"iframe","ref":"@types/iframe/event.d.ts#L118","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventEmitAndWait","kind":"iframe","ref":"@types/iframe/event.d.ts#L126","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventRemoveListener","kind":"iframe","ref":"@types/iframe/event.d.ts#L139","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventClearEvent","kind":"iframe","ref":"@types/iframe/event.d.ts#L148","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventClearListener","kind":"iframe","ref":"@types/iframe/event.d.ts#L157","dl":"vendor/th-shim.js#L193","host":""},{"name":"eventClearAll","kind":"iframe","ref":"@types/iframe/event.d.ts#L164","dl":"vendor/th-shim.js#L193","host":""},{"name":"getButtonEvent","kind":"script","ref":"@types/iframe/script.d.ts#L13","dl":"vendor/th-shim.js#L224","host":""},{"name":"getScriptButtons","kind":"script","ref":"@types/iframe/script.d.ts#L24","dl":"vendor/th-more.js#L163","host":""},{"name":"replaceScriptButtons","kind":"script","ref":"@types/iframe/script.d.ts#L41","dl":"vendor/th-more.js#L163","host":""},{"name":"updateScriptButtonsWith","kind":"script","ref":"@types/iframe/script.d.ts#L54","dl":"vendor/th-more.js#L163","host":""},{"name":"appendInexistentScriptButtons","kind":"script","ref":"@types/iframe/script.d.ts#L76","dl":"vendor/th-more.js#L163","host":""},{"name":"getScriptName","kind":"script","ref":"@types/iframe/script.d.ts#L79","dl":"vendor/th-more.js#L164","host":""},{"name":"getScriptInfo","kind":"script","ref":"@types/iframe/script.d.ts#L82","dl":"vendor/th-more.js#L164","host":""},{"name":"replaceScriptInfo","kind":"script","ref":"@types/iframe/script.d.ts#L89","dl":"vendor/th-more.js#L164","host":""},{"name":"getScriptWorldbookName","kind":"script","ref":"@types/iframe/script.d.ts#L102","dl":"","host":""},{"name":"reloadIframe","kind":"iframe","ref":"@types/iframe/util.d.ts#L30","dl":"vendor/th-more.js#L175","host":""},{"name":"getIframeName","kind":"iframe","ref":"@types/iframe/util.d.ts#L37","dl":"vendor/th-shim.js#L191","host":""},{"name":"getCurrentMessageId","kind":"frame","ref":"@types/iframe/util.d.ts#L46","dl":"vendor/th-shim.js#L190","host":""},{"name":"getScriptId","kind":"script","ref":"@types/iframe/util.d.ts#L55","dl":"vendor/th-shim.js#L191","host":""},{"name":"getAllVariables","kind":"iframe","ref":"@types/iframe/variables.d.ts#L9","dl":"vendor/th-more.js#L175","host":""},{"name":"setvar","kind":"pt","ref":"docs/reference.md#L67","dl":"src/lib/engine.ts#L128","host":""},{"name":"setLocalVar","kind":"pt","ref":"docs/reference.md#L69","dl":"src/lib/engine.ts#L128","host":""},{"name":"setGlobalVar","kind":"pt","ref":"docs/reference.md#L70","dl":"src/lib/engine.ts#L128","host":""},{"name":"setMessageVar","kind":"pt","ref":"docs/reference.md#L71","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getvar","kind":"pt","ref":"docs/reference.md#L100","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getLocalVar","kind":"pt","ref":"docs/reference.md#L102","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getGlobalVar","kind":"pt","ref":"docs/reference.md#L103","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getMessageVar","kind":"pt","ref":"docs/reference.md#L104","dl":"src/lib/ejs.ts#L76","host":""},{"name":"incvar","kind":"pt","ref":"docs/reference.md#L134","dl":"src/lib/ejs.ts#L76","host":""},{"name":"incLocalVar","kind":"pt","ref":"docs/reference.md#L136","dl":"src/lib/ejs.ts#L76","host":""},{"name":"incGlobalVar","kind":"pt","ref":"docs/reference.md#L137","dl":"src/lib/ejs.ts#L76","host":""},{"name":"incMessageVar","kind":"pt","ref":"docs/reference.md#L138","dl":"src/lib/ejs.ts#L76","host":""},{"name":"decvar","kind":"pt","ref":"docs/reference.md#L152","dl":"src/lib/ejs.ts#L76","host":""},{"name":"decLocalVar","kind":"pt","ref":"docs/reference.md#L154","dl":"src/lib/ejs.ts#L76","host":""},{"name":"decGlobalVar","kind":"pt","ref":"docs/reference.md#L155","dl":"src/lib/ejs.ts#L76","host":""},{"name":"decMessageVar","kind":"pt","ref":"docs/reference.md#L156","dl":"src/lib/ejs.ts#L76","host":""},{"name":"execute","kind":"pt","ref":"docs/reference.md#L164","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getwi","kind":"pt","ref":"docs/reference.md#L174","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getWorldInfo","kind":"pt","ref":"docs/reference.md#L175","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getchar","kind":"pt","ref":"docs/reference.md#L187","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getChara","kind":"pt","ref":"docs/reference.md#L188","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getpreset","kind":"pt","ref":"docs/reference.md#L197","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getPresetPrompt","kind":"pt","ref":"docs/reference.md#L198","dl":"src/lib/ejs.ts#L76","host":""},{"name":"define","kind":"pt","ref":"docs/reference.md#L210","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getqr","kind":"pt","ref":"docs/reference.md#L221","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getQuickReply","kind":"pt","ref":"docs/reference.md#L222","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getCharData","kind":"pt","ref":"docs/reference.md#L231","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getWorldInfoData","kind":"pt","ref":"docs/reference.md#L277","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getQuickReplyData","kind":"pt","ref":"docs/reference.md#L286","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getWorldInfoActivatedData","kind":"pt","ref":"docs/reference.md#L297","dl":"src/lib/ejs.ts#L76","host":""},{"name":"evalTemplate","kind":"pt","ref":"docs/reference.md#L310","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getEnabledWorldInfoEntries","kind":"pt","ref":"docs/reference.md#L323","dl":"src/lib/ejs.ts#L76","host":""},{"name":"print","kind":"pt","ref":"docs/reference.md#L331","dl":"src/lib/ejs.ts#L76","host":""},{"name":"activewi","kind":"pt","ref":"docs/reference.md#L341","dl":"src/lib/ejs.ts#L76","host":""},{"name":"activateWorldInfo","kind":"pt","ref":"docs/reference.md#L342","dl":"src/lib/ejs.ts#L76","host":""},{"name":"activateWorldInfoByKeywords","kind":"pt","ref":"docs/reference.md#L363","dl":"src/lib/ejs.ts#L76","host":""},{"name":"selectActivatedEntries","kind":"pt","ref":"docs/reference.md#L385","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getChatMessage","kind":"pt","ref":"docs/reference.md#L394","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getChatMessages","kind":"pt","ref":"src/function/chat.ts#L67","dl":"src/lib/ejs.ts#L76","host":""},{"name":"activateRegex","kind":"pt","ref":"docs/reference.md#L439","dl":"src/lib/ejs.ts#L76","host":""},{"name":"injectPrompt","kind":"pt","ref":"docs/reference.md#L451","dl":"src/lib/ejs.ts#L76","host":""},{"name":"getPromptsInjected","kind":"pt","ref":"docs/reference.md#L467","dl":"src/lib/ejs.ts#L76","host":""},{"name":"hasPromptsInjected","kind":"pt","ref":"docs/reference.md#L475","dl":"src/lib/ejs.ts#L76","host":""},{"name":"matchChatMessages","kind":"pt","ref":"docs/reference.md#L496","dl":"src/lib/ejs.ts#L76","host":""},{"name":"parseJSON","kind":"pt","ref":"docs/reference.md#L506","dl":"src/lib/ejs.ts#L76","host":""},{"name":"jsonPatch","kind":"pt","ref":"docs/reference.md#L517","dl":"src/lib/ejs.ts#L76","host":""},{"name":"patchVariables","kind":"pt","ref":"docs/reference.md#L529","dl":"src/lib/ejs.ts#L76","host":""},{"name":"delvar","kind":"pt","ref":"docs/reference.md#L542","dl":"src/lib/ejs.ts#L76","host":""},{"name":"delLocalVar","kind":"pt","ref":"docs/reference.md#L545","dl":"src/lib/ejs.ts#L76","host":""},{"name":"delGlobalVar","kind":"pt","ref":"docs/reference.md#L546","dl":"src/lib/ejs.ts#L76","host":""},{"name":"delMessageVar","kind":"pt","ref":"docs/reference.md#L547","dl":"src/lib/ejs.ts#L76","host":""},{"name":"insvar","kind":"pt","ref":"docs/reference.md#L562","dl":"src/lib/ejs.ts#L76","host":""},{"name":"insertLocalVar","kind":"pt","ref":"docs/reference.md#L565","dl":"src/lib/ejs.ts#L76","host":""},{"name":"insertGlobalVar","kind":"pt","ref":"docs/reference.md#L566","dl":"src/lib/ejs.ts#L76","host":""},{"name":"insertMessageVar","kind":"pt","ref":"docs/reference.md#L567","dl":"src/lib/ejs.ts#L76","host":""},{"name":"setVariableSchema","kind":"pt","ref":"docs/reference.md#L575","dl":"src/lib/ejs.ts#L76","host":""},{"name":"EjsTemplate.evalTemplate","kind":"object","ref":"docs/reference.md#L1117","dl":"src/lib/thscripts.ts#L95","host":""},{"name":"EjsTemplate.prepareContext","kind":"object","ref":"docs/reference.md#L1127","dl":"src/lib/thscripts.ts#L95","host":""},{"name":"EjsTemplate.getSyntaxErrorInfo","kind":"object","ref":"docs/reference.md#L1137","dl":"","host":""},{"name":"EjsTemplate.setFeatures","kind":"object","ref":"docs/reference.md#L1167","dl":"","host":""},{"name":"EjsTemplate.allVariables","kind":"object","ref":"docs/reference.md#L1175","dl":"","host":""},{"name":"EjsTemplate.resetFeatures","kind":"object","ref":"docs/reference.md#L1180","dl":"","host":""},{"name":"EjsTemplate.refreshWorldInfo","kind":"object","ref":"docs/reference.md#L1185","dl":"","host":""},{"name":"EjsTemplate.saveVariables","kind":"object","ref":"docs/reference.md#L1204","dl":"","host":""},{"name":"EjsTemplate.parseJSON","kind":"object","ref":"docs/reference.md#L1214","dl":"","host":""},{"name":"EjsTemplate.jsonPatch","kind":"object","ref":"docs/reference.md#L1225","dl":"","host":""},{"name":"EjsTemplate.getFeatures","kind":"object","ref":"docs/reference.md#L1232","dl":"","host":""},{"name":"EjsTemplate.compileTemplate","kind":"object","ref":"docs/reference.md#L1242","dl":"","host":""},{"name":"if / else","kind":"syntax","ref":"docs/features.md#L3","dl":"src/lib/ejs.ts#L131","host":""},{"name":"for","kind":"syntax","ref":"docs/features.md#L3","dl":"src/lib/ejs.ts#L149","host":""},{"name":"@INJECT","kind":"syntax","ref":"docs/features.md#L215","dl":"","host":""},{"name":"[GENERATE:BEFORE]","kind":"syntax","ref":"docs/features.md#L68","dl":"","host":""},{"name":"api.on","kind":"dl","ref":"src/lib/ext.ts#L40","dl":"src/lib/ext.ts#L40","host":""},{"name":"api.store.get","kind":"dl","ref":"src/lib/ext.ts#L29","dl":"src/lib/ext.ts#L29","host":""},{"name":"api.store.set","kind":"dl","ref":"src/lib/ext.ts#L30","dl":"src/lib/ext.ts#L30","host":""},{"name":"api.command","kind":"dl","ref":"src/lib/ext.ts#L42","dl":"src/lib/ext.ts#L42","host":""},{"name":"api.panel","kind":"dl","ref":"src/lib/ext.ts#L44","dl":"src/lib/ext.ts#L44","host":""},{"name":"api.composerAction","kind":"dl","ref":"src/lib/ext.ts#L46","dl":"src/lib/ext.ts#L46","host":""},{"name":"api.chat.current","kind":"dl","ref":"src/lib/ext.ts#L52","dl":"src/lib/ext.ts#L52","host":""},{"name":"api.ai.quick","kind":"dl","ref":"src/lib/ext.ts#L53","dl":"src/lib/ext.ts#L53","host":""},{"name":"getChatVar","kind":"dlTpl","ref":"src/lib/ejs.ts#L78","dl":"src/lib/engine.ts#L128","host":""},{"name":"getExtensionStatus","kind":"th","ref":"src/function/index.ts#L321","dl":"src/th/misc.ts#L126","host":321},{"name":"Mvu.getMvuData","kind":"mvu","ref":"@types/iframe/exported.mvu.d.ts#L155","dl":"vendor/th-shim.js#L244","host":""},{"name":"SillyTavern.getContext","kind":"st","ref":"https://docs.sillytavern.app/for-contributors/writing-extensions/","dl":"vendor/th-shim.js#L286","host":""},{"name":"api.getVariables","kind":"absent","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.id","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.appVersion","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.h","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.icon","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.btn","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.iconBtn","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.avatar","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.toast","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.modal","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.menu","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.form","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.confirm","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.prompt","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.go","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.render","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.data","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.macro","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.messageAction","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.textFilter","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.theme","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.page","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.style","kind":"dl","ref":"src/guide/ext.ts#L17","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.reveal","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.roomName","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.groupTitle","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.generate","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.send","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.insert","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.addSystemMessage","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.save","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.redraw","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.redrawMsg","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.setStatus","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.scrollTo","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.openDrawer","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.push","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.stop","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.getInput","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.chat.setInput","kind":"dl","ref":"src/guide/ext.ts#L18","dl":"src/lib/ext.ts#L23","host":""},{"name":"api.ai.tokens","kind":"dl","ref":"src/guide/ext.ts#L19","dl":"src/lib/ext.ts#L53","host":""},{"name":"api.ai.macro","kind":"dl","ref":"src/guide/ext.ts#L19","dl":"src/lib/ext.ts#L53","host":""}]};

// Pure policy. Never calls a function mentioned in the request.

const environments = {
  'dl.frame': 'DL 메시지 화면',
  'dl.script': 'DL 허용 스크립트',
  'dl.template': 'DL 기본 템플릿',
  'dl.extension': 'DL 독립 확장',
  'st.frame': 'ST Helper 화면',
  'st.script': 'ST Helper 스크립트',
  'st.template': 'ST 원본 EJS',
  'st.extension': 'ST 독립 확장',
};
const ratings = {
  tested: '제한 시험 통과',
  source: '구현 확인',
  conditional: '조건부',
  noop: '기능 없음',
  unsupported: '미지원',
  unknown: '미확인',
  scope: '다른 실행 위치',
};
const provider = (k) =>
  ['dl', 'absent', 'dlTpl'].includes(k)
    ? 'DL'
    : k === 'st'
      ? 'ST'
      : ['pt', 'syntax', 'object'].includes(k)
        ? 'PT'
        : 'TH';
const urlFor = (id, file) => {
  if (!file) return '';
  if (file.startsWith('https://')) return file;
  const { repository, commit } = registry.sources[id];
  return 'https://github.com/' + repository + '/blob/' + commit + '/' + file;
};
const records = new Map();
for (const row of registry.rows) {
  const k = row.name.toLowerCase();
  if (!records.has(k)) records.set(k, []);
  records.get(k).push(row);
}
const alias = { preparecontext: 'EjsTemplate.prepareContext', getcontext: 'SillyTavern.getContext' };
const helperKinds = ['th', 'script', 'iframe', 'frame', 'mvu'];
const vars =
  /^(getVariables|replaceVariables|updateVariablesWith|insertOrAssignVariables|insertVariables|deleteVariable)$/;
const readers = /^(getvar|getLocalVar|getMessageVar|getChatVar|getGlobalVar)$/;
const tree = /^(getScriptTrees|replaceScriptTrees|updateScriptTreesWith)$/;
const scriptOnly =
  '허용된 Helper 스크립트에서만 사용하세요. 메시지 화면에 스크립트 ID나 버튼 소유권을 가정하지 마세요.';
const dlGate = 'src/th/index.tsx#L20';
const tplPath = 'src/lib/engine.ts#L128';
const tplParser = 'src/lib/ejs.ts#L76';
const dlExt = 'src/guide/ext.ts#L17';
const thMore = 'vendor/th-more.js#L2';
const thShim = 'vendor/th-shim.js#L136';
const reference = 'src/function/index.ts#L481';
function chooseRecord(name, loc, qualifier = '') {
  const rows = records.get(name.toLowerCase()) || [];
  if (!rows.length) return;
  if (qualifier === 'th') return rows.find((x) => helperKinds.includes(x.kind)) || rows[0];
  return (
    (loc === 'template'
      ? rows.find((x) => x.kind === 'pt')
      : rows.find((x) => helperKinds.includes(x.kind))) || rows[0]
  );
}
// Each rule concerns one execution location. An out-of-scope symbol may exist on a different object.
function decide(row, target, opt) {
  const [p, loc] = target.split('.'),
    dl = p === 'dl',
    frame = loc === 'frame',
    script = loc === 'script',
    ext = loc === 'extension',
    tpl = loc === 'template';
  const n = row.name,
    k = row.kind;
  const base = provider(k);
  const answer = (status, reason, file, repo = dl ? 'DL' : base) => {
    const sources = [
      file && urlFor(repo, file),
      dl && row.dl && urlFor('DL', row.dl),
      urlFor(base, row.ref),
    ].filter(Boolean);
    return {
      target,
      name: n,
      provider: base,
      status,
      label: ratings[status],
      reason,
      policy: ['tested', 'source'].includes(status)
        ? 'limited'
        : status === 'conditional'
          ? 'verify'
          : 'exclude',
      sources: [...new Set(sources)],
    };
  };
  const wrong = (why, file, repo) => answer('scope', why, file, repo);
  const maybe = (why, file, repo) => answer('conditional', why, file, repo);
  const no = (why, file) => answer('unsupported', why, file);
  const blank = (why, file) => answer('noop', why, file);
  const unknown = (why, file) => answer('unknown', why, file);
  const implemented = (why, file, repo) => answer('source', why, file, repo);
  const tested = (why, file) => answer('tested', why, file);
  if (k === 'dl' || k === 'absent') {
    if (!dl || !ext)
      return wrong(
        'activate(api)의 DreamLand 독립 확장 전용 이름입니다. 이 위치에 api 객체를 가정하지 마세요.',
        dlExt,
        'DL',
      );
    if (k === 'absent')
      return no(
        '공개 API에 없습니다. 화면 변수는 Helper에서 읽고 확장 자체 설정은 api.store로 분리하세요.',
        dlExt,
      );
    if (
      opt.guide &&
      (n.startsWith('api.chat.') ||
        ['api.command', 'api.composerAction', 'api.panel'].includes(n) ||
        (n === 'api.on' && opt.prompt))
    )
      return wrong(
        '일반 채팅에만 연결됩니다. 등불지기 요청이나 제작 대화 ID로 사용하지 마세요. 등불지기 첨부 경로를 사용하세요.',
        'src/guide/agent.ts#L219',
      );
    if (n === 'api.on' && opt.prompt)
      return implemented(
        'prompt:ready는 일반 채팅 프롬프트 이벤트입니다. 등불지기 요청에는 적용되지 않습니다.',
        'src/guide/ext.ts#L21',
      );
    if (n.startsWith('api.store.'))
      return implemented(
        '확장 ID에 속한 비동기 저장소입니다. 대화별 키는 확장에서 구분하세요.',
        'src/lib/ext.ts#L28',
      );
    if (n === 'api.chat.current')
      return implemented('일반 채팅 상태입니다. 제작 대화 ID를 제공하지 않습니다.', 'src/lib/ext.ts#L52');
    if (n === 'api.chat.generate' || n === 'api.ai.quick')
      return maybe('모델 호출과 비용이 발생할 수 있습니다. 명시적 생성 요청에만 사용하세요.');
    if (n.startsWith('api.chat.'))
      return maybe(
        '열린 일반 채팅과 작업 대상을 확인하세요. 변경·저장·전송은 사용자가 요청한 범위로 제한하세요.',
      );
    if (['api.data', 'api.appVersion', 'api.id'].includes(n))
      return implemented('함수가 아닌 공개 속성입니다. 읽기 전용으로 다루세요.');
    return implemented(
      'DreamLand의 activate(api)에서 사용하는 공개 멤버입니다. 메시지 iframe으로 옮기지 마세요.',
    );
  }
  if (k === 'st') {
    if (dl && (frame || script))
      return maybe(
        '내장 호환 객체만 제공합니다. 원본의 전체 문맥, 이벤트, 저장 메서드를 가정하지 마세요.',
        'vendor/th-shim.js#L286',
      );
    if (dl || !ext)
      return wrong(
        '원본 SillyTavern 독립 확장의 진입점입니다. DreamLand 확장에서는 activate(api)를 사용하세요.',
      );
    return maybe('대상 SillyTavern 버전의 공개 context 멤버를 확인하세요.');
  }
  if (k === 'object') {
    if (dl) {
      if (!script && !ext)
        return wrong(
          'DreamLand 기본 템플릿이나 메시지 iframe에 EjsTemplate 전역을 가정하지 마세요.',
          'src/lib/thscripts.ts#L95',
        );
      if (!['EjsTemplate.prepareContext', 'EjsTemplate.evalTemplate'].includes(n))
        return no(
          '내장 호환 객체가 제공하는 두 메서드에 포함되지 않습니다. 원본 설치를 추정하지 마세요.',
          'src/lib/thscripts.ts#L104',
        );
      if (n.endsWith('evalTemplate') && opt.extra)
        return no(
          '내장 evalTemplate은 text만 읽습니다. 별도 context와 options는 반영되지 않습니다.',
          'src/lib/thscripts.ts#L106',
        );
      return maybe(
        '스크립트 시작 시 호스트 창에 생성될 수 있습니다. 호출 위치에서 객체를 확인하세요. ' +
          (n.endsWith('evalTemplate')
            ? 'text만 처리하며 마지막 메시지로 대체 조회하지 않습니다.'
            : 'extra와 채팅·전역 조회만 확인했습니다. 원본의 두 번째 인자를 가정하지 마세요.'),
        'src/lib/thscripts.ts#L95',
      );
    }
    return ext
      ? maybe(
          '원본 ST-Prompt-Template이 초기화되고 globalThis.EjsTemplate에 해당 메서드가 있는지 확인하세요.',
        )
      : wrong('원본 엔진의 외부 호출용 메서드입니다. iframe 전역이나 템플릿 내부와 구분하세요.');
  }
  if (k === 'pt' || k === 'dlTpl' || k === 'syntax') {
    if (!tpl)
      return wrong('템플릿이 처리되는 본문에서만 사용하세요. JS에서 쓰는 Helper 함수와 구분하세요.');
    if (!dl) {
      if (k === 'dlTpl')
        return unknown(
          '원본에서 이 별칭을 확인하지 못했습니다. getLocalVar 또는 getvar의 scope를 확인하세요.',
        );
      if (n === 'getChatMessages' && (opt.object || opt.swipes))
        return no(
          '원본 템플릿은 개수와 역할 또는 시작·끝 위치를 받습니다. Helper 옵션 객체를 사용하지 마세요.',
        );
      if (n === 'getChatMessages')
        return maybe(
          '원본 EJS의 반환값은 string[]입니다. 양수 한 개는 앞에서 N개, 음수는 끝에서 N개입니다.',
          'src/function/chat.ts#L67',
        );
      if (n === 'getvar')
        return maybe(
          '원본 EJS가 설치·활성화된 처리 단계에서 scope와 defaults를 지정할 수 있습니다.',
          'docs/reference.md#L100',
        );
      if (k === 'syntax') return maybe('원본 확장 활성화와 이 구문의 처리 단계·본문 위치를 확인하세요.');
      if (/^(set|inc|dec|ins|del|patch)/.test(n))
        return maybe('원본 확장과 저장 범위를 확인하세요. 렌더링·재생성 때 중복 변경을 방지하세요.');
      return maybe(
        'ST-Prompt-Template 원본 문서에 등재된 함수입니다. 설치·활성화와 처리 단계를 확인하세요.',
      );
    }
    if (k === 'syntax') {
      if (n === 'if / else')
        return tested('단순 수치 비교와 양쪽 분기만 시험했습니다.', 'src/lib/ejs.ts#L131');
      if (n === 'for')
        return no(
          '반복문이 처리되지 않고 본문이 한 번 남을 수 있습니다. 목록을 미리 계산하세요.',
          'src/lib/ejs.ts#L149',
        );
      return unknown('원본과 같은 삽입 위치·순서를 확인하지 못했습니다. 자동 생성에서 제외하세요.');
    }
    if (readers.test(n)) {
      if (opt.object)
        return no(
          '옵션 객체는 해석되지 않습니다. 단순 키와 ?? 기본값을 사용하고 전역은 getGlobalVar로 읽으세요.',
          tplParser,
        );
      if (opt.nullKey)
        return no('null은 전체 변수 조회로 처리되지 않습니다. 필요한 키를 직접 지정하세요.', tplParser);
      if (opt.dot)
        return no(
          '중첩 값에 점 경로를 사용하지 마세요. 루트 키 조회 후 대괄호로 접근하세요.',
          'src/lib/ejs.ts#L76',
        );
      if (opt.extra)
        return blank(
          '조회 함수는 첫 인자만 읽습니다. 추가 인자로 범위나 기본값을 지정해도 반영되지 않습니다.',
          tplParser,
        );
      if (n === 'getGlobalVar') return tested('전역 변수에서 키 하나를 읽는 경우만 확인했습니다.', tplPath);
      if (n !== 'getvar')
        return maybe(
          '세 별칭은 getvar와 같은 경로입니다. 채팅 값이 우선이며 없을 때 마지막 메시지를 봅니다. 범위 강제에 사용하지 마세요.',
          tplParser,
        );
      return tested(
        '키 하나를 읽으면 채팅 값이 우선이고 없을 때 마지막 메시지를 봅니다. 0과 누락을 구분하세요.',
        tplPath,
      );
    }
    if (['setvar', 'setLocalVar', 'setGlobalVar'].includes(n))
      return blank(
        '기본 tpl에 저장 콜백이 없습니다. 실제 값 변경은 허용된 Helper에서 처리하고 템플릿은 읽기에만 쓰세요.',
        tplPath,
      );
    return no(
      '기본 해석기의 호출 목록 밖입니다. 실패 시 양쪽 문구가 남을 수 있으므로 값을 미리 계산하고 단순 조건으로 분기하세요.',
      tplParser,
    );
  }
  if (tpl)
    return wrong(
      '템플릿 본문에 Helper JS를 넣지 마세요. 템플릿 제공자의 조회 함수를 사용하세요.',
      dl ? tplParser : 'docs/reference.md#L100',
      dl ? 'DL' : 'PT',
    );
  if (ext) {
    if (dl)
      return wrong(
        'DreamLand 독립 확장은 activate(api)를 사용합니다. Helper 전역과 api.*를 혼용하지 마세요.',
        dlExt,
      );
    if (row.host)
      return maybe(
        '원본 Helper 설치 후 globalThis.TavernHelper.' +
          n +
          ' 멤버를 확인하세요. 맨 이름은 전역으로 가정하지 마세요.',
        'src/function/index.ts#L' + row.host,
      );
    return wrong(
      '원본의 iframe 바인딩 또는 별도 모듈이 필요합니다. 독립 확장 전역으로 호출하지 마세요.',
      reference,
      'TH',
    );
  }
  if (k === 'frame' && script)
    return wrong(
      '메시지 화면 전용입니다. 스크립트에서는 필요한 메시지 ID를 명시하세요. 최신 메시지와 구분하세요.',
      dl ? 'vendor/th-shim.js#L190' : '@types/iframe/util.d.ts#L46',
    );
  if (k === 'script' && frame)
    return wrong(scriptOnly, dl ? 'vendor/th-more.js#L86' : '@types/iframe/script.d.ts#L1');
  if (n === 'getExtensionInstallationInfo')
    return no(
      '공개 이름은 getExtensionStatus입니다. 선언 이름으로 직접 부르지 마세요.',
      dl ? 'vendor/th-more.js#L169' : 'src/function/index.ts#L321',
    );
  if (n === 'eventOnButton')
    return maybe('구식 별칭입니다. 스크립트에서는 eventOn과 getButtonEvent를 조합하세요.');
  if (k === 'mvu')
    return maybe(
      'MVU 준비와 실제 데이터 구조를 확인하세요. 함수 존재만으로 갱신 경로를 보장할 수 없습니다.',
    );
  if (vars.test(n) && opt.type === 'invalid')
    return no(
      '지원하는 type인지 확인하세요. 잘못된 범위는 기본 채팅 변수를 잘못 읽거나 쓸 수 있습니다.',
      dl ? thShim : '@types/function/variables.d.ts#L1',
    );
  if (vars.test(n) && opt.type === 'extension' && !opt.extensionId)
    return no(
      '확장 변수에는 extension_id가 필요합니다. 별도의 확장 전용 저장소와 구분하세요.',
      dl ? 'vendor/th-shim.js#L141' : '@types/function/variables.d.ts#L28',
    );
  if (vars.test(n) && opt.type === 'script' && frame)
    return wrong(
      '현재 스크립트 전용 변수입니다. 메시지 화면의 사본을 스크립트 저장소로 가정하지 마세요.',
      dl ? 'vendor/th-shim.js#L140' : 'src/function/variables.ts#L100',
    );
  if (n === 'getChatMessages' && opt.positional && !opt.object)
    return no(
      'Helper는 범위와 옵션 객체를 받습니다. 원본 템플릿의 위치 인자나 역할 문자열을 그대로 넘기지 마세요.',
      dl ? 'vendor/th-shim.js#L105' : 'src/function/chat_message.ts#L71',
    );
  if (!dl) {
    if (n === 'getChatMessages')
      return implemented(
        'Helper 설치 전제. 범위와 옵션 객체를 받아 메시지 객체 배열을 반환합니다. include_swipes에 따라 모양이 달라집니다.',
      );
    if (n === 'getCurrentMessageId' || n === 'getScriptId')
      return implemented(
        'Helper가 활성화된 해당 iframe에서만 ID를 조회하세요.',
        'src/function/util.ts#L97',
      );
    if (n === 'getVariables')
      return implemented(
        'Helper 설치 전제. 범위를 지정하고 사본을 읽으세요. message_id 생략 시 최신 메시지입니다.',
        'src/function/variables.ts#L100',
      );
    if (n === 'registerVariableSchema' || n === 'getProxyPresetNames')
      return implemented(
        '원본 Helper 구현을 확인했습니다. 설치·버전을 확인하고 DreamLand 동작과 구분하세요.',
      );
    return maybe(
      '원본 Helper의 선언 범위입니다. 설치·활성화와 입력 조건을 확인하세요. 실제 호스트 동작은 미시험입니다.',
    );
  }
  if (tree.test(n)) {
    if (frame)
      return n === 'getScriptTrees'
        ? blank(
            '메시지 화면의 로컬 대체값은 빈 배열입니다. 스크립트가 없다는 근거가 아닙니다.',
            'vendor/th-more.js#L91',
          )
        : no(
            '메시지 화면에서는 스크립트 교체가 거부됩니다. 권한을 승인한 스크립트에서 별도로 검토하세요.',
            dlGate,
          );
    if (opt.type === 'preset')
      return n === 'getScriptTrees'
        ? blank('프리셋 트리 조회는 빈 배열입니다.', 'src/th/misc.ts#L80')
        : no('프리셋 스크립트 교체는 거부됩니다.', 'src/th/misc.ts#L95');
    return maybe(
      '허용 스크립트와 호스트 연결이 필요합니다. 전역·캐릭터만 검토하고 변경 전 대상과 재승인 여부를 확인하세요.',
      'src/th/misc.ts#L77',
    );
  }
  if (n === 'getModelList')
    return frame
      ? no('메시지 화면에서는 명시적으로 차단됩니다. 승인된 스크립트에서만 검토하세요.', dlGate)
      : maybe(
          '허용된 스크립트와 사용자가 설정한 연결 정보가 필요합니다. 외부 요청은 자동 실행하지 마세요.',
          'src/th/gen.ts#L202',
        );
  if (n === 'registerVariableSchema')
    return blank(
      '기본 호환 함수의 본문이 비어 있습니다. MVU 스키마 등록 성공으로 간주하지 마세요.',
      'vendor/th-shim.js#L199',
    );
  if (n === 'getProxyPresetNames')
    return blank(
      '추가 모듈이 있어도 고정 빈 배열을 반환합니다. 실제 프록시 유무는 판별할 수 없습니다.',
      'vendor/th-more.js#L150',
    );
  if (n === 'isAdmin')
    return blank('항상 false입니다. 실제 사용자 권한을 판별할 수 없습니다.', 'vendor/th-more.js#L167');
  if (['installExtension', 'uninstallExtension', 'reinstallExtension'].includes(n))
    return no(
      '기본 호환 경로가 501을 반환합니다. DreamLand의 설치 화면을 사용하세요.',
      'src/th/misc.ts#L120',
    );
  if (n === 'updateExtension')
    return blank('내장 이름에 대한 성공 응답도 실제 갱신을 수행하지 않습니다.', 'src/th/misc.ts#L130');
  if (
    [
      'getExtensionType',
      'getExtensionStatus',
      'isInstalledExtension',
      'getTavernHelperExtensionId',
    ].includes(n)
  )
    return maybe(
      '내장 이름 목록이나 고정 메타데이터입니다. 원본의 실제 설치·갱신·함수 지원 증거로 쓰지 마세요.',
      'src/th/misc.ts#L117',
    );
  if (/^getTavern(Helper)?Version$/.test(n))
    return maybe(
      '고정된 호환 버전 문자열입니다. 버전으로 기능 지원을 판정하지 마세요.',
      'vendor/th-shim.js#L198',
    );
  if (n === 'getWorldbook')
    return maybe(
      '추가 모듈과 호스트 연결이 필요합니다. 비동기 반환값은 월드북 항목 배열입니다.',
      'vendor/th-more.js#L120',
    );
  if (n === 'getCharData')
    return maybe(
      '추가 모듈과 초기화된 캐릭터 사본에 따라 반환 필드가 달라집니다. 전체 캐릭터 원본을 가정하지 마세요.',
      'vendor/th-shim.js#L196',
    );
  if (n === 'getScriptWorldbookName')
    return unknown('기본 호환부에서 직접 대응을 확인하지 못했습니다.', thMore);
  if (k === 'script')
    return maybe(
      '실행을 허용한 스크립트와 소유 ID를 확인하세요. 버튼의 등록과 해제는 같은 스크립트에서 처리하세요.',
      'src/lib/thscripts.ts#L130',
    );
  if (n === 'getCurrentMessageId' || n === 'getLastMessageId')
    return frame
      ? tested(
          n === 'getCurrentMessageId'
            ? '현재 화면의 ID입니다. 마지막 메시지와 다를 수 있습니다.'
            : '마지막 메시지 ID입니다. 현재 화면과 구분하세요.',
          'vendor/th-shim.js#L190',
        )
      : implemented('마지막 메시지 ID입니다. 빈 대화를 처리하세요.', 'vendor/th-shim.js#L190');
  if (n === 'getMessageId')
    return maybe(
      '전달한 iframe 이름을 파싱하지 않고 초기화된 msgId를 반환합니다.',
      'vendor/th-shim.js#L190',
    );
  if (n === 'getAllVariables')
    return maybe(
      frame
        ? '전역·캐릭터·채팅·현재 위치까지의 메시지를 합칩니다. 같은 키는 뒤의 값이 덮습니다.'
        : '스크립트에서는 스크립트·채팅 값을 합치며 메시지 반복 병합을 하지 않습니다.',
      'vendor/th-more.js#L97',
    );
  if (n === 'getChatMessages') {
    if (opt.swipes && !opt.macro)
      return maybe(
        '기본 호환부는 include_swipes 옵션으로 반환 구조를 전환하지 않습니다. 실제 사본의 필드를 확인하세요.',
        'vendor/th-shim.js#L105',
      );
    if (opt.macro)
      return no(
        '범위 매크로가 해석되지 않아 지정 범위 밖의 사본도 반환될 수 있습니다. 계산한 숫자 범위만 전달하세요.',
        'vendor/th-shim.js#L97',
      );
    return frame
      ? tested(
          '숫자 범위와 role·hide_state 필터만 시험했습니다. 메시지 객체 사본 배열입니다.',
          'vendor/th-shim.js#L105',
        )
      : implemented(
          '메시지 객체 사본 배열입니다. 원본 EJS의 문자열 배열과 구분하세요.',
          'vendor/th-shim.js#L105',
        );
  }
  if (vars.test(n)) {
    if (opt.type === 'extension')
      return maybe(
        '읽기는 로컬 사본입니다. 호스트 저장 후 새 iframe에서 복원된다고 가정하지 마세요.',
        'vendor/th-shim.js#L135',
      );
    if (opt.type === 'script')
      return maybe(
        '읽기는 현 스크립트의 사본입니다. 다른 script_id를 지정해도 읽기 사본이 바뀌지 않습니다.',
        'vendor/th-shim.js#L140',
      );
    if (n !== 'getVariables')
      return maybe(
        '현재 범위와 저장 완료를 별도로 확인하세요. 전체 교체 시 다른 필드를 보존하세요.',
        'src/chat/frameBridge.ts#L179',
      );
    if (['character', 'preset'].includes(opt.type))
      return maybe(
        '활성 캐릭터 또는 프리셋이 제공한 변수 사본인지 확인하세요.',
        'src/chat/frameBridge.ts#L53',
      );
    const why =
      opt.type === 'global'
        ? '전역 변수 사본입니다. 현재 채팅에 한정되지 않습니다.'
        : opt.type === 'message'
          ? 'message_id 생략 시 최신 메시지입니다. 현재 화면은 ID를 지정하세요. 범위 밖은 빈 객체입니다.'
          : '기본은 채팅 변수입니다. 반환된 사본 변경만으로 저장되지 않습니다.';
    return frame ? tested(why, thShim) : implemented(why, thShim);
  }
  if (n === 'retrieveDisplayedMessage' && frame)
    return blank('메시지 화면에는 호스트 DOM 연결이 없어 빈 결과가 됩니다.', 'vendor/th-more.js#L161');
  if (['getTavernFile', 'uploadTavernFile', 'deleteTavernFile'].includes(n))
    return maybe(
      'DreamLand 내부 저장소를 사용합니다. 원본 서버의 파일과 동기화되지 않습니다.',
      'src/th/misc.ts#L134',
    );
  if (/^eventEmit/.test(n))
    return maybe(
      '등록한 리스너, 다른 화면 전파와 비동기 종료 시점을 확인하세요.',
      'vendor/th-shim.js#L171',
    );
  if (/^event/.test(n))
    return implemented(
      '로컬 이벤트 등록·해제 경로를 확인했습니다. 원본의 모든 이벤트 전달과 인자 호환은 별도 확인하세요.',
      'vendor/th-shim.js#L154',
    );
  if (n === 'stopAllGeneration')
    return maybe(
      '일반 채팅 생성까지 중단될 수 있습니다. 대상 하나만 중지하려면 ID를 확인하세요.',
      'src/th/gen.ts#L200',
    );
  if (/^(generate|generateRaw|stopGenerationById)$/.test(n))
    return maybe(
      '연결과 호출 옵션을 확인하세요. 생성 시 should_return_reasoning에 따라 문자열 또는 객체가 반환됩니다.',
      'src/th/gen.ts#L187',
    );
  if (
    /^(triggerSlash|injectPrompts|uninjectPrompts|getWorldbook|waitGlobalInitialized|initializeGlobal)$/.test(
      n,
    )
  )
    return maybe('호스트 연결과 대상 확인이 필요합니다. 일반 채팅 경로와 등불지기 요청을 구분하세요.');
  return unknown(
    '직접 동작과 반환값을 확인하지 못했습니다. 함수명 일치만으로 생성하지 마세요.',
    row.dl || thMore,
  );
}
const cleanOptionKeys = [
  'wrongCase',
  'nullKey',
  'type',
  'object',
  'extra',
  'swipes',
  'dot',
  'positional',
  'extensionId',
  'guide',
  'prompt',
  'macro',
];
function safeOptions(opt = {}) {
  const result = {};
  for (const key of cleanOptionKeys) if (opt?.[key] === true) result[key] = true;
  if (
    ['chat', 'character', 'preset', 'global', 'message', 'script', 'extension', 'invalid'].includes(
      opt?.type,
    )
  )
    result.type = opt.type;
  return result;
}
function inspectFunction(name, target, options = {}) {
  if (!Object.hasOwn(environments, target)) throw new TypeError('Unknown environment');
  const q = String(name).replace(/^globalThis\./, '');
  const qualified = q.startsWith('TavernHelper.');
  const simple = q.replace(/^TavernHelper\./, '');
  const row = chooseRecord(
    Object.hasOwn(alias, simple.toLowerCase()) ? alias[simple.toLowerCase()] : simple,
    target.split('.')[1],
    qualified ? 'th' : '',
  );
  if (!row) {
    const bad =
      target === 'dl.extension' &&
      /^api\.(?:(?:chat|ai|store)\.)?\w+$/i.test(q) &&
      !/^api\.(store|ai|chat)$/i.test(q);
    return {
      target,
      name: bad ? 'api.[미등록]' : '[미등록 호출]',
      provider: '?',
      status: bad ? 'unsupported' : 'unknown',
      label: ratings[bad ? 'unsupported' : 'unknown'],
      policy: 'exclude',
      reason: bad
        ? '대상 버전의 공개 api 멤버 목록에 없습니다.'
        : '이름과 호출 조건을 검증하지 못했습니다. 도감 예시에서 제외하세요.',
      sources: bad ? [urlFor('DL', dlExt)] : [],
    };
  }
  const result = decide(row, target, safeOptions(options));
  if (options.wrongCase && result.policy !== 'exclude' && target !== 'dl.template')
    return {
      ...result,
      status: 'unsupported',
      label: ratings.unsupported,
      policy: 'exclude',
      reason:
        'JS 식별자는 대소문자를 구분합니다. 표준 표기 ' +
        row.name +
        '를 확인하고 해당 환경의 호출 조건을 먼저 점검하세요.',
    };
  if (qualified && !(helperKinds.includes(row.kind) && row.kind !== 'mvu'))
    return {
      ...result,
      status: 'scope',
      label: ratings.scope,
      policy: 'exclude',
      reason: 'TavernHelper가 제공하는 메서드로 확인되지 않습니다. 제공자를 구분하세요.',
    };
  return result;
}
function compatibilityMatrix() {
  return registry.rows.map((row) => ({
    name: row.name,
    kind: row.kind,
    provider: provider(row.kind),
    cells: Object.keys(environments).map((target) => decide(row, target, {})),
  }));
}
// Read only short, balanced call shapes. Never persist a user string, argument or arbitrary identifier.
function optionsOf(s, i) {
  const tail = s.slice(i, i + 600).trimStart();
  const flags = {};
  if (tail[0] !== '(') return flags;
  let quote = '',
    depth = 0,
    end = tail.length;
  for (let j = 0; j < tail.length; j++) {
    const c = tail[j];
    if (quote) {
      if (c === '\\') j++;
      else if (c === quote) quote = '';
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      continue;
    }
    if ('([{'.includes(c)) depth++;
    if (')]}'.includes(c) && --depth === 0) {
      end = j;
      break;
    }
    if (c === ',' && depth === 1) flags.extra = true;
  }
  const args = tail.slice(1, end);
  const typ = args.match(/['"]?\btype['"]?\s*:\s*['"]?([a-z_]+)/i)?.[1];
  if (typ)
    flags.type = ['chat', 'character', 'preset', 'global', 'message', 'script', 'extension'].includes(typ)
      ? typ
      : 'invalid';
  if (/\bextension_id\b\s*['"]?\s*:/.test(args)) flags.extensionId = true;
  if (args.includes('{') && !args.includes('{{')) flags.object = true;
  if (/\binclude_swipes\b/.test(args)) flags.swipes = true;
  if (/\{\{lastMessageId\}\}/i.test(args)) flags.macro = true;
  if (/^\s*['"][^'"]*\.[^'"]*['"]/.test(args) || /^\s*\.[a-z_$]/i.test(tail.slice(end + 1)))
    flags.dot = true;
  if (flags.extra && /,\s*(?:['"](?:user|system|assistant)['"]|-?\d+)/.test(args)) flags.positional = true;
  if (/prompt:ready/.test(args)) flags.prompt = true;
  return flags;
}
const envWords = {
  frame:
    /상태\s*(?:창|바|패널)|메시지\s*(?:화면|안|속|내부|하단|iframe)|메시지\s*프레임|인벤토리|소지품|\biframe\b/i,
  script: /스크립트(?:에서|로|에|용|의|가|는|를|만|와|\s|$)|스크립트\s*(?:버튼|환경)|\bscript\b/i,
  template:
    /\bejs\b|(?:기본|원본|프롬프트)\s*템플릿|템플릿(?:에서|용|에|의|으로|\s|$)|ST[- ]Prompt[- ]Template|<%/i,
  extension:
    /^\/(?:확장|ext|extension|plugin|插件|扩展)(?:\s|$)|독립\s*확장|확장(?:에서|으로|용|을)|플러그인|설치형|manifest\.json|\bextension\b(?!\s*['"])/i,
};
const families = {
  frame: 'frame',
  script: 'script',
  th: 'helper',
  iframe: 'helper',
  mvu: 'mvu',
  pt: 'template',
  syntax: 'template',
  object: 'script',
  dlTpl: 'template',
  dl: 'extension',
  absent: 'extension',
  st: 'extension',
};
function detectCalls(input) {
  const s = String(input ?? '')
    .normalize('NFKC')
    .replace(
      /\x60{3}[\s\S]*?(?:\x60{3}|(?![\s\S]))|^\s*>.*$|“[^”]*”|「[^」]*」|‘[^’]*’|https?:\/\/\S+/gm,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();
  const bare = s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, ' ');
  const places = Object.keys(envWords).filter((k) => envWords[k].test(bare));
  if (
    places.includes('template') &&
    /\bhelper\b|헬퍼/i.test(bare) &&
    /비교|차이|각각|둘 다|함께|같이/.test(bare) &&
    !places.includes('frame') &&
    !places.includes('script')
  )
    places.push('frame');
  const mentions = [],
    seen = new Set();
  function push(name, kind, options = {}) {
    const key = JSON.stringify([name, options]);
    if (seen.has(key)) return;
    seen.add(key);
    mentions.push({ name, kind, options });
  }
  for (const m of s.matchAll(
    /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|(?:globalThis\.)?(?:TavernHelper\.|EjsTemplate\.|SillyTavern\.|api\.(?:(?:chat|store|ai)\.)?|Mvu\.)?[a-zA-Z_$][\w$]*/g,
  )) {
    const raw = m[0].replace(/^globalThis\./, '');
    if (/^['"]/.test(raw)) continue;
    const qualified = /^TavernHelper\./.test(raw);
    const lower = raw.replace(/^TavernHelper\./, '').toLowerCase();
    if (['for', 'if', 'function'].includes(lower)) continue;
    const tail = s.slice(m.index + m[0].length, m.index + m[0].length + 600),
      call = /^\s*\(/.test(tail);
    if (
      ['generate', 'print', 'execute', 'define', 'jsonpatch'].includes(lower) &&
      !call &&
      !places.includes('template')
    )
      continue;
    const row = chooseRecord(
      Object.hasOwn(alias, lower) ? alias[lower] : lower,
      places.includes('template') ? 'template' : 'frame',
      qualified ? 'th' : '',
    );
    if (!row) {
      if (
        /^api\.(?:(?:chat|ai|store)\.)?\w+$/.test(raw) &&
        !['api.store', 'api.chat', 'api.ai'].includes(raw)
      )
        push('api.[미등록]', 'absent');
      else if (
        call &&
        (/^(?:TavernHelper|Mvu|SillyTavern|api|EjsTemplate)\./.test(raw) ||
          (places.length && /^(get|set|update|delete|replace|inject|register)[A-Z]/.test(raw)))
      )
        push('[미등록 호출]', 'unknown');
      continue;
    }
    const opt = optionsOf(s, m.index + m[0].length);
    if (call && !Object.hasOwn(alias, lower) && raw.replace(/^TavernHelper\./, '') !== row.name)
      opt.wrongCase = true;
    if (/등불지기|lampkeeper/i.test(bare)) opt.guide = true;
    if (row.name === 'api.on' && /prompt:ready/.test(s)) opt.prompt = true;
    if (call && readers.test(row.name) && /^[^(]*\(\s*null\s*[,)]/.test(tail)) opt.nullKey = true;
    if (!call && readers.test(row.name) && /\b(?:scope|defaults|noCache)\b|옵션\s*객체/i.test(bare))
      opt.object = true;
    if (!call && row.name === 'getChatMessages' && /include_swipes/i.test(bare)) opt.swipes = true;
    if (!call && tree.test(row.name) && /프리셋/.test(bare)) opt.type = 'preset';
    push((qualified ? 'TavernHelper.' : '') + row.name, row.kind, opt);
  }
  if (/@INJECT\b/i.test(bare)) push('@INJECT', 'syntax');
  if (/\[GENERATE:BEFORE\]/i.test(bare)) push('[GENERATE:BEFORE]', 'syntax');
  if (places.includes('template')) {
    if (/\bfor\b\s*(?:\(|문)|\bfor\b(?=\s*$)|반복문/i.test(bare)) push('for', 'syntax');
    if (/\bif\b\s*(?:\(|문|\/|else)/i.test(bare)) push('if / else', 'syntax');
  }
  return { places, mentions };
}
function primaryTopic(call) {
  return families[call.kind] || null;
}
function reviewCalls(mentions, targets) {
  const results = [],
    seen = new Set();
  for (const target of targets) {
    if (!Object.hasOwn(environments, target)) continue;
    for (const entry of mentions) {
      const name = entry?.name;
      if (typeof name !== 'string') continue;
      const result = inspectFunction(
        name === 'api.[미등록]' ? 'api.unlisted' : name,
        target,
        entry.options,
      );
      const k = JSON.stringify(result);
      if (!seen.has(k)) results.push(result);
      seen.add(k);
    }
  }
  return results;
}
function carryCalls(mentions) {
  return mentions.slice(0, 12).flatMap((entry) => {
    if (!entry || typeof entry.name !== 'string') return [];
    const key = entry.name.replace(/^TavernHelper\./, '').toLowerCase();
    const row = records.get(key)?.find((x) => x.name === entry.name.replace(/^TavernHelper\./, ''));
    return row ? [{ name: entry.name, options: safeOptions(entry.options) }] : [];
  });
}

// For plain-language requests, expose the actual methods used by the selected references.
// This display does not promote a conditional method into an automatic example.
const representative = {
  'frame.id': ['getCurrentMessageId', 'getLastMessageId'],
  'th.read': ['getVariables'],
  'th.events': ['eventOn'],
  'th.messages': ['getChatMessages'],
  'th.write': ['updateVariablesWith', 'replaceVariables'],
  'th.command': ['triggerSlash'],
  'th.world': ['getWorldbook'],
  'th.generate': ['generateRaw'],
  'th.inject': ['injectPrompts'],
  'script.button': ['getScriptButtons', 'getButtonEvent'],
  'mvu.ready': ['waitGlobalInitialized'],
  'dl.lookup': ['getvar', 'getGlobalVar'],
  'dl.condition': ['if / else'],
  'dl.nested': ['getvar'],
  'pt.read': ['getvar'],
  'pt.write': ['setvar'],
  'pt.chat': ['getChatMessages'],
  'pt.world': ['getwi'],
  'pt.inject': ['injectPrompt'],
  'dl.context': ['EjsTemplate.evalTemplate'],
  'pt.api': ['EjsTemplate.prepareContext'],
  'dl.store': ['api.store.get', 'api.store.set'],
  'dl.panel': ['api.panel'],
  'dl.actions': ['api.on'],
  'st.module': ['SillyTavern.getContext'],
};
function referenceChecks(cards, targets) {
  const checked = new Map();
  for (const card of cards)
    for (const t of targets) {
      if (!card.targets.includes(t)) continue;
      for (const name of representative[card.id] || []) {
        checked.set(t + ':' + name, { ...inspectFunction(name, t), derived: true });
      }
    }
  return Array.from(checked.values());
}



// Lampkeeper selector 1.1. No network, evaluation or persistence in this module.
const names = {
  frame: '메시지 화면',
  inventory: '인벤토리',
  template: '조건부 문구',
  script: '스크립트',
  extension: '독립 확장',
  guide: '등불지기 연결',
  mvu: 'MVU',
  debug: '진단',
  helper: 'Helper',
  style: '화면 꾸미기',
};
const RX = {
  dl: /드림\s*랜드|dream\s*land|\bdl\b/i,
  st: /실리\s*[타태][번븐]|실리\s*터번|실리용|silly\s*tavern(?![ -]?helper|\s*\.)|\bst\b(?![- ]prompt)/i,
  frame:
    /상태\s*(?:창|바|패널)|스테이터스|메시지\s*(?:에\s*(?:버튼|표시|카드)|안|내부|하단|속|아래|내|밑)|답변\s*(?:밑|하단|아래)|채팅\s*(?:안|속|하단)|iframe|status\s*(?:bar|panel)|getcurrentmessageid|프론트엔드\s*(?:화면|ui)/i,
  inventory: /인벤토리|소지품|아이템\s*(?:목록|수량|창)|가방\s*(?:창|열|펼|접|안)|inventory/i,
  template:
    /\bejs\b|ST[- ]?Prompt[- ]?Template|프롬프트\s*템플릿|setlocalvar\b|setglobalvar\b|setmessagevar\b|조건부\s*(?:로어북|월드북|문구|대사|말투)|동적\s*(?:로어북|월드북)|getwi\b|getworldinfo\b|getchar\b|getvar\b|setvar\b|getglobalvar\b|getlocalvar\b|getmessagevar\b|incvar\b|@inject\b|\[generate:|injectprompt\b|<%/i,
  script:
    /스크립트\s*(?:버튼|라이브러리|단추|관리|이벤트)|백그라운드\s*스크립트|스크립트로|스크립트를?\s*(?:만들|제작)|script\s*(?:button|library)|getbuttonevent|getscriptbuttons|getscriptid|waitglobalinitialized|EjsTemplate|prepareContext|evalTemplate/i,
  extension:
    /^\s*\/(?:확장|extension|ext|plugin|扩展|插件)(?:\s|$)|독립\s*확장|(?:프론트엔드|프런트엔드|설치형|전용|용)\s*확장|플러그인|확장\s*(?:기능|프로그램|만들|제작|개발|설정|형태|추가|코드)|확장(?:을|으로|에서|용|이랑|과)|설정\s*(?:패널|창|메뉴)\s*(?:을|에|추가|만들|달|만드|$)|장면\s*서랍|manifest\.json|\bextension\b|\bapi\.(?:panel|on|store|chat|command|composeraction|getvariables)|getcontext\b|extensionSettings/i,
  mvu: /\bmvu\b|stat_data|initvar|json\s*patch|registermvuschema|magvarupdate|\/상태변수|^\/변수|변수\s*갱신\s*틀/i,
  helper:
    /tavern[ -]?helper|타[번븐]\s*헬퍼|[태타]번\s*도우미|헬퍼|酒馆助手|js[- ]slash[- ]runner|getvariables|replacevariables|updatevariableswith|insertorassignvariables|eventon|triggerslash|getchatmessages|getworldbook\b|getmodellist|getscripttrees|replacescripttrees|registervariableschema|getproxypresetnames|generateraw|\bgenerate\s*\(|injectprompts\b|추가\s*(?:ai\s*)?생성/i,
  guide:
    /등불지기.{0,20}(?:자동\s*(?:참조|첨부|선택)|제작\s*도감|대화별\s*기억|자료\s*선택|입력창\s*연동)|제작\s*도감.{0,15}(?:자동|확장|엔진)|자동\s*(?:참조|첨부).{0,8}등불지기/i,
};
const negative =
  '(?:은|는|을|를|도|만|없이)?\\s*(?:없이|말고|빼(?:고|줘|기)?|제외|금지|삭제|사용\\s*안|안\\s*쓰|(?:사용|포함|첨부|참조|넣|쓰|붙이)(?:하)?지\\s*(?:마|말|않)|필요\\s*없)';
const denied = (s, re) => new RegExp('(?:' + re.source + ')' + negative, 'i').test(s);
const uniq = (a) => [...new Set(a)];
const caption = { dl: 'DreamLand', st: 'SillyTavern', both: '두 환경' };
const known = new Set(Object.keys(names));
const validPlatform = (x) => Object.hasOwn(caption, x);
const clean = (s) =>
  String(s ?? '')
    .normalize('NFKC')
    .replace(
      /\x60{3}[\s\S]*?(?:\x60{3}|(?![\s\S]))|^\s*>.*$|“[^”]*”|「[^」]*」|"[^"\n]*"|‘[^’]*’|https?:\/\/\S+/gm,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();
const any = (list, values) => values.some((t) => list.includes(t));
function createSelector(catalog) {
  if (catalog?.format !== 'lampkeeper.core' || !Array.isArray(catalog.cards))
    throw Error('Unsupported catalog');
  const index = new Map(catalog.cards.map((c) => [c.id, c]));
  const rules = catalog.routing;
  const validIds = (keys) => uniq((Array.isArray(keys) ? keys : []).filter((x) => index.has(x)));
  function select(input, opts = {}) {
    const s = clean(input),
      hit = (re) => re.test(s),
      skip = [],
      warnings = [],
      scores = {},
      reasons = [];
    const { places, mentions } = detectCalls(input);
    let checks = [];
    const context = opts.previous;
    const old =
      context &&
      validPlatform(context.platform) &&
      Array.isArray(context.topics) &&
      context.topics.every((x) => known.has(x))
        ? {
            platform: context.platform,
            topics: uniq(context.topics),
            cards: validIds(context.cards),
            calls: carryCalls(Array.isArray(context.calls) ? context.calls : []),
            examples: [],
          }
        : null;
    const manual = known.has(opts.topic) && !['debug', 'style'].includes(opts.topic) ? opts.topic : null;
    const off = new Set(Object.keys(RX).filter((k) => denied(s, RX[k])));
    if (Array.isArray(opts.exclude)) for (const k of opts.exclude) if (known.has(k)) off.add(k);
    const exclusion = [...off].map((x) => names[x] || caption[x]);
    if (exclusion.length) skip.push('제외 요청 · ' + exclusion.join(', '));
    const see = (k) => !off.has(k) && hit(RX[k]);
    const more = hit(
      /안 올라|안 보여|오류가|작동하지|숫자만|폰트만|테두리만|여백만|간격만|빼고|빼줘|아까|앞서|이전|이어서|방금|다시|수정|이거|이걸|그거|그걸|도 바꿔|고쳐|이어\s*줘|바꿔|바꿔줘|조금 더|추가해|계속|변경해|그대로|직전|마저|옮겨|내보내|포팅|이식|더 크게|색만|색상만|글자만|크기만|위치만|다듬|보완|스타일만|해당|previous|revise|continue/i,
    );
    const fresh = hit(/새\s*(?:대화|프로젝트|작업|주제)|처음부터|새로\s*만들|이전.*잊|완전히 새/);
    const follow =
      !!old &&
      more &&
      !fresh &&
      !manual &&
      !hit(
        /(?:번역|오탈자|맞춤법|인사말|성격|줄거리|문체|배경\s*설정|이름|외모|날씨|점심|자기소개).{0,12}(?:수정|바꿔|고쳐|다시|변경|추천)|(?:새\s*캐릭터|새\s*작품)/,
      );
    const def = validPlatform(opts.platform) ? opts.platform : 'auto';
    const dl = see('dl'),
      st = see('st');
    const both =
      hit(/둘\s*다\s*(?:지원|호환|비교)|양쪽|두\s*(?:환경|플랫폼)|동시\s*지원|공통으로|호환되게/) ||
      (dl && st && hit(/비교|차이|둘\s*다|모두/));
    let stated = dl && st ? (both ? 'both' : 'conflict') : st ? 'st' : dl ? 'dl' : both ? 'both' : '';
    if (dl && st && !both) {
      if (/(?:실리[태타]번|sillytavern).*(?:드림랜드|dreamland)\s*(?:로|용으로)/i.test(s)) stated = 'dl';
      if (/(?:드림랜드|dreamland).*(?:실리[태타]번|sillytavern)\s*(?:로|용으로)/i.test(s)) stated = 'st';
    }
    const platform =
      def !== 'auto'
        ? def
        : stated && stated !== 'conflict'
          ? stated
          : validPlatform(opts.pin)
            ? opts.pin
            : follow
              ? old.platform
              : 'dl';
    const empty = (status, reason) => ({
      status,
      checks,
      platform,
      topics: [],
      title: reason,
      targets: [],
      scores,
      reasons: [reason],
      excluded: skip,
      warnings,
      cards: [],
      examples: [],
      text: '',
      characters: 0,
      memory: null,
    });
    if (
      !s ||
      opts.disabled ||
      hit(
        /(?:도감|자료|참고\s*자료|자동\s*참조|첨부)(?:은|는|를|을)?\s*(?:없이|빼|제외|끄기|꺼|(?:첨부|참조|사용)?하지\s*마|붙이지\s*마)|^\/(?:help|도움|tour)(?:\s|$)/i,
      )
    )
      return empty('none', '자료 없이 전송');
    if (
      !opts.override &&
      (stated === 'conflict' || (def !== 'auto' && stated && stated !== def) || off.has(platform))
    )
      return empty('clarify', '대상 환경을 선택해 주세요');
    if (
      !manual &&
      hit(
        /(?:성격|외모|이름|배경|첫\s*인사|첫\s*메시지|줄거리|서사|맞춤법|오탈자)만|^안녕[!?. ]*$|^(?:감사|고마워)[!?. ]*$/,
      )
    )
      return empty('none', '외부 기술 자료 불필요');
    const debug = hit(
      /오류|에러|안\s*(?:돼|되|보|나오|바뀌|바뀜|올라|떠|먹|움직|되네)|비어|빈\s*상태창|고장|저장되지|작동하지|진단|둘\s*다\s*출력|두\s*(?:문구|분기)|0으로 고정|문제\s*해결|undefined|null\b|bug\b/i,
    );
    const style = hit(
      /(?:색상?|테두리|글자|숫자|크기|위치|스타일|폰트|디자인|정렬|간격|여백|css|모양)(?:만|을?\s*(?:수정|변경|바꿔|크게|작게|키워|더|아래|위로))/i,
    );
    const tone = hit(
      /말투|대사|태도|대화\s*스타일|반응|문구|행동|성격|로어북|월드북|프롬프트|친근|다정|반말/,
    );
    const condition = hit(
      /따라|이상|이하|미만|초과|넘으|넘으면|조건|분기|높으|높아|낮으|일\s*때|이면|라면|되면|바뀌|달라지|달라져|변하|다르게/,
    );
    const meter = hit(/호감도|점수|친밀도|신뢰도|체력|기분|수치|변수|affinity|stat_data|mvu/i);
    const extCmd = hit(/^\/(?:확장|ext|extension|plugin|插件|扩展)(?:\s|$)/i);
    const explicitExt = hit(
      /^\/(확장|ext|extension|plugin|插件|扩展)(\s|$)|독립\s*확장|설치형|api\.|manifest\.json|플러그인|확장(?:을|으로|에서)|확장\s*(개발|만들|제작|설정)|장면\s*서랍|extensionSettings|getContext/i,
    );
    const templateFlag = see('template') || (!off.has('template') && tone && condition && meter);
    const frameFlag =
      see('frame') ||
      (!off.has('frame') &&
        hit(
          /인터랙티브|스마트폰\s*(?:화면|ui)|html.{0,8}(?:카드|화면|버튼)|버튼.{0,12}메시지\s*(?:속|안)/i,
        ));
    const scriptFlag =
      see('script') ||
      (!off.has('script') &&
        hit(/(?:응답|답변|메시지).{0,10}(?:후|마다).{0,8}자동\s*(?:실행|수정|저장|갱신)/));
    const mvu = see('mvu'),
      inv = see('inventory');
    const score = (key, sig, why, boost = false) => {
      if (off.has(key) || !sig) return;
      scores[key] =
        (sig === 6 ? rules.weights.explicit : rules.weights.feature_pair) +
        (boost ? rules.weights.matching_structure : 0) +
        (follow && old.topics.includes(key) ? rules.weights.same_task_edit : 0);
      reasons.push(names[key] + ' · ' + why);
    };
    if (manual && extCmd && !['extension', 'guide'].includes(manual))
      return empty('clarify', '/확장은 독립 확장 자료만 사용');
    if (manual) score(manual, 6, '직접 선택');
    else if (see('guide')) {
      score('guide', 6, '제작도감 연동');
      if (extCmd) score('extension', 6, '확장 진입점');
    } else if (
      !off.has('extension') &&
      (explicitExt || (see('extension') && !frameFlag && !inv && !scriptFlag))
    ) {
      score('extension', explicitExt ? 6 : 4, '확장 진입점과 설정');
      if (see('template') || see('helper') || frameFlag) skip.push('독립 확장과 메시지 내부 함수 분리');
    } else {
      if (inv && !off.has('frame')) score('inventory', 4, '소지품 화면');
      if (frameFlag && !inv) score('frame', see('frame') ? 6 : 4, '메시지에 표시', meter);
      if (templateFlag)
        score(
          'template',
          see('template') ? 6 : 4,
          see('template') ? '템플릿 지정' : '상태에 따른 문구',
          meter,
        );
      if (scriptFlag) score('script', see('script') ? 6 : 4, '스크립트 실행');
      if (mvu) score('mvu', 6, '변수 구조 명시');
      if (
        see('helper') &&
        (!templateFlag ||
          hit(
            /헬퍼|Tavern[ -]?Helper|JS[- ]Slash[- ]Runner|getVariables|triggerSlash|eventOn|generateRaw|injectPrompts\b/i,
          ))
      )
        score('helper', 6, 'Helper API');
    }
    // An explicitly named execution location outranks a function's usual location.
    const active = mentions.filter(
      (m) =>
        !off.has(primaryTopic(m)) &&
        !(off.has('helper') && ['iframe', 'script', 'frame', 'th'].includes(m.kind)),
    );
    const moving =
      follow &&
      old.calls.length &&
      !active.length &&
      places.length === 1 &&
      hit(/이걸|그걸|옮겨|이식|포팅|아까|그대로|이전|내보내/);
    if ((active.length || moving) && !manual && !scores.guide && !extCmd) {
      const explicit = places.filter((x) => !off.has(x));
      if (explicit.length) {
        const only = explicit.length === 1 ? explicit[0] : null;
        if (only && !(only === 'template' && frameFlag && inv)) {
          for (const k of Object.keys(scores)) {
            if (
              k === only ||
              k === 'mvu' ||
              (only === 'frame' && ['inventory', 'helper'].includes(k)) ||
              (only === 'script' && k === 'helper')
            )
              continue;
            if (
              only === 'template' &&
              k === 'helper' &&
              hit(/헬퍼|Tavern[ -]?Helper/i) &&
              !hit(/TavernHelper\./)
            )
              continue;
            if (only === 'frame' && k === 'template' && tone && condition && meter) continue;
            delete scores[k];
          }
        }
        for (const place of explicit)
          if (!scores[place] && !(place === 'frame' && scores.inventory)) score(place, 6, '실행 위치 지정');
      } else if (!Object.keys(scores).length) {
        for (const m of active) {
          const topic = primaryTopic(m);
          if (topic && !scores[topic]) score(topic, 6, '함수 색인 일치');
        }
      }
      for (let i = reasons.length - 1; i >= 0; i--)
        if (!Object.keys(scores).some((k) => reasons[i].startsWith(names[k] + ' · '))) reasons.splice(i, 1);
    }

    if (!Object.keys(scores).length && !follow && debug && meter && !off.has('helper'))
      score('helper', 4, '변수 상태 진단');
    if (!Object.keys(scores).length && !follow && hit(/버튼|설정|변수|호감도|화면|패널|UI\b/i)) {
      scores.general = hit(/버튼.{0,10}(?:기능|동작|연결)|변수.{0,8}(?:저장|표시)|패널.{0,6}설정/) ? 2 : 1;
      return empty(
        scores.general >= rules.threshold_suggest ? 'suggest' : 'none',
        scores.general >= 2 ? '어디에 넣을 기능인지 정해 주세요' : '관련 기술이 불분명함',
      );
    }
    let topics = Object.keys(scores).filter((k) => scores[k] >= rules.threshold_auto);
    const inherits =
      follow &&
      (topics.length === 0 || topics.every((k) => old.topics.includes(k))) &&
      !hit(/새\s*캐릭터|새\s*확장|대신|이제부터/);
    if (inherits) {
      topics = uniq([
        ...topics,
        ...old.topics.filter((k) => !off.has(k) && k !== 'style' && k !== 'debug'),
      ]);
      reasons.push('같은 제작 대화에서 복원');
    }
    if (inherits && off.has('frame')) topics = topics.filter((k) => k !== 'inventory');
    if (!topics.length) return empty('none', more ? '이어갈 제작 기록 없음' : '외부 기술 자료 불필요');
    if (topics.includes('guide') && platform !== 'dl') return empty('clarify', '등불지기는 DreamLand 전용');
    const has = (k) => topics.includes(k);
    if (off.has('helper') && (has('script') || has('inventory') || has('frame'))) {
      topics = topics.filter((k) => !['frame', 'script', 'inventory', 'helper'].includes(k));
      warnings.push('Helper 제외 · 동적 화면 자료 생략');
    }
    if (!topics.length || (off.has('helper') && has('mvu') && !has('template')))
      return empty('none', '요청한 기술 제외');
    const styleOnly = style && any(topics, ['inventory', 'frame']) && !debug;
    const mv = has('mvu'),
      panel = has('frame') || has('inventory');
    const tasks = platform === 'both' ? ['dl', 'st'] : [platform];
    const picked = [],
      targets = [],
      wanted = [],
      notes = [];
    const detailOnly = hit(/설명만|비교만|차이점|차이만|코드\s*없이|코드는?\s*빼|예시\s*없이/);
    const specific = hit(/타입|함수|사용법|문법|어떻게|왜\s|뭔가요|뭐야|설명/);
    const refOnly = debug || detailOnly || specific || styleOnly;
    const add = (env, ...ids) => {
      for (const id of ids) {
        const card = index.get(id);
        if (!card || !card.targets.includes(env)) continue;
        if (off.has('mvu') && /^(mvu\.|dl\.nested)/.test(id)) continue;
        targets.push(env);
        picked.push(id);
      }
    };

    const allowExample = !refOnly && !off.has('helper') && !off.has('mvu');
    for (const p of tasks) {
      const dl = p === 'dl',
        ext = p + '.extension',
        template = p + '.template',
        screen = p + '.frame',
        script = p + '.script';
      if (has('guide')) {
        add('guide', 'guide.boundary', 'guide.restore');
        if (!has('extension')) continue;
      }
      if (has('extension')) {
        add(ext, dl ? 'dl.module' : 'st.module', dl ? 'dl.store' : 'st.settings');
        if (dl) {
          if (hit(/설정|패널|서랍|api\.panel/i) || (inherits && old.cards?.includes('dl.panel'))) {
            add(ext, 'dl.panel');
            if (!refOnly) wanted.push('settings.mjs');
          }
          if (hit(/일반\s*채팅|이벤트|api\.(?:on|command|composeraction)|prompt:ready|명령어/iu))
            add(ext, 'dl.actions');
          if (see('helper') || see('template') || see('script'))
            warnings.push('DreamLand 독립 확장의 공개 API만 사용');
        } else {
          if (see('helper') || see('template') || hit(/EjsTemplate|prepareContext|evalTemplate/i))
            add(ext, 'st.optional');
          if (see('template') || hit(/EjsTemplate|evalTemplate|prepareContext/i)) add(ext, 'pt.api');
        }
        continue;
      }
      if (styleOnly) {
        add(screen, 'frame.layout');
        continue;
      }
      if (has('template')) {
        if (!dl && mv && !panel && !has('script'))
          notes.push(
            'Verify the actual MVU variable owner and its mapping to Prompt Template. Never assume a built-in bridge.',
          );
        if (dl) {
          add(template, 'dl.lookup', mv ? 'dl.nested' : 'dl.condition', 'dl.fallback');
          if (mv) {
            add(template, 'mvu.owner');
            if (!refOnly && hit(/호감도|affinity|친밀도/i)) wanted.push('bond.ejs');
          }
          if (
            hit(
              /set(?:global|local|message)?var|incvar|getwi|getworldinfo|getchar|@inject|injectprompt|\[generate:|\bfor\b|defaults|getchatmessages/i,
            )
          ) {
            warnings.push('기본 템플릿의 미지원·미확인 문법 제외');
            notes.push(
              'DreamLand templates: use only the documented read-only subset. Do not emit the requested unsupported call.',
            );
          }
        } else {
          add(template, 'pt.stage', 'pt.read');
          if (
            hit(/setvar|incvar|setLocalVar|setMessageVar|setGlobalVar|변수.{0,8}(?:저장|쓰기|변경|증가)/i)
          )
            add(template, 'pt.write');
          if (hit(/getwi\b|getWorldInfo\b|월드북.{0,6}(?:참조|불러|조회)/i)) add(template, 'pt.world');
          if (hit(/getChatMessages?\b|메시지.{0,6}조회/i)) add(template, 'pt.chat');
          if (hit(/@inject|injectprompt\b|\[generate:/i)) add(template, 'pt.inject');
          if (!refOnly && !mv && hit(/호감도|affinity/i)) wanted.push('st-tone.ejs');
        }
      }
      if (has('script')) {
        if (!dl && hit(/EjsTemplate|evalTemplate|prepareContext/i))
          warnings.push('원본 EjsTemplate의 독립 확장용 호출은 스크립트에서 제외');
        if (
          hit(/버튼|단추|getButtonEvent|getScriptButtons/i) ||
          (inherits && old.cards?.includes('script.button'))
        )
          add(script, 'script.button');
        if (dl && hit(/EjsTemplate|prepareContext|evalTemplate/i)) add(script, 'dl.context');
        if (mv) add(script, 'mvu.ready');
        add(script, 'th.events');
      }
      if (panel) add(screen, 'frame.layout', 'frame.id');
      const e = has('script') && !panel ? script : screen;
      if (panel || has('script') || has('helper') || (mv && !has('template'))) {
        add(e, 'th.read');
        if (panel || hit(/eventon|스와이프|이벤트|갱신/i)) add(e, 'th.events');
        if (hit(/getchatmessages?\b|메시지.{0,6}(?:기록|조회)|스와이프/i)) add(e, 'th.messages');
        if (
          hit(/updatevariableswith|replacevariables|insertorassignvariables|변수.{0,6}(?:수정|저장|변경)/i)
        )
          add(e, 'th.write');
        if (hit(/triggerSlash|슬래시|명령\s*실행|버튼.{0,8}(?:전송|보내)/i)) add(e, 'th.command');
        if (hit(/getWorldbook\b|월드북.{0,6}(?:검색|조회)/i)) add(e, 'th.world');
        if (hit(/\bgenerate\s*\(|generateraw|추가\s*(?:ai\s*)?생성/i)) add(e, 'th.generate');
        if (hit(/injectPrompts\b|프롬프트\s*(?:주입|삽입)/i)) add(e, 'th.inject');
        if (
          dl &&
          (debug ||
            hit(
              /getModelList|getScriptTrees|replaceScriptTrees|registerVariableSchema|getProxyPresetNames/i,
            ))
        )
          add(e, 'dl.gates');
      }
      if (mv) {
        const loc = has('template') && dl ? template : e;
        if (has('template') && !dl && !panel && !has('script') && !has('helper')) continue;
        add(loc, 'mvu.owner');
        if (
          dl &&
          hit(/초기화|초기값|초깃값|InitVar|새.{0,6}캐릭터|처음부터|새로\s*만들|JSONPatch/i) &&
          !debug
        ) {
          add(loc, 'mvu.init');
          if (!refOnly && hit(/호감도|affinity|인벤토리|inventory|예시|예제/i)) wanted.push('InitVar.json');
        }
      }
      if (has('inventory'))
        notes.push(
          'Keep inventory disclosure local. Handle an empty inventory and render item names safely. Do not consume items or write state without an explicit request.',
        );
      if (dl && panel && allowExample) {
        if (mv) {
          if (has('inventory')) wanted.push('inventory.html');
          else if (hit(/호감도|친밀도|affinity/i)) wanted.push('status.html');
        } else
          notes.push(
            'No MVU structure was confirmed. Use the existing state owner. Do not invent stat_data or initialize new variables.',
          );
      }
    }
    if (
      inherits &&
      platform === old.platform &&
      !off.size &&
      !styleOnly &&
      !hit(/만\s*(?:고쳐|수정|바꿔)/)
    ) {
      for (const id of validIds(old.cards)) {
        const card = index.get(id);
        if (
          [
            'th.generate',
            'th.inject',
            'th.write',
            'pt.write',
            'th.command',
            'mvu.init',
            'pt.inject',
          ].includes(id)
        )
          continue;
        if (card.targets.some((x) => targets.includes(x))) picked.push(id);
      }
    }
    if (debug) {
      warnings.push('진단 우선 · 초기화·쓰기 예제 생략');
      notes.push(
        'Diagnose first. Inspect the field owner, scope, message ID, selected swipe and actual rendered prompt. Preserve existing values.',
      );
    }
    if (has('helper') && !has('script') && !panel && !has('extension'))
      notes.push(
        'Helper reference is scoped to the message frame. Confirm the intended execution context before porting it.',
      );
    if (styleOnly)
      notes.push(
        'Only change presentation. Preserve bindings, field paths, update rules and event ownership.',
      );
    if (platform === 'both') {
      notes.push('Compare the two runtimes separately. Do not mix their entry points or signatures.');
      wanted.length = 0;
    }
    // Resolve capabilities after filtering by environment. Never inherit an earlier verdict.
    const calls = active.length ? active : (inherits || moving) && !styleOnly && !off.size ? old.calls : [];
    if (calls.length > 12) return empty('clarify', '한 번에 함수 12개까지 · 범위를 좁혀 주세요');
    const contexts = uniq(targets).map((t) => (t === 'guide' ? 'dl.extension' : t));
    checks = reviewCalls(calls, uniq(contexts));
    const risky = checks.filter((x) => x.policy === 'exclude');
    if (checks.length) {
      const held = checks.filter((x) => x.policy === 'verify');
      if (risky.length) warnings.push('자동 사용 제외 ' + risky.length + '건 · 실행 위치와 대안 확인');
      if (held.length) warnings.push('조건 확인 필요 ' + held.length + '건');
      notes.unshift(
        'Function checks apply per location. Never use excluded calls or assume unverified prerequisites. Use only the listed alternative or ask for the missing prerequisite.',
        ...checks.map(
          (x) => '- ' + x.target + ' / ' + x.name + ' [' + x.label + ' · ' + x.policy + '] ' + x.reason,
        ),
      );
      if ((risky.length || held.length) && wanted.length) {
        wanted.length = 0;
        skip.push('호환성 확인 전 예제 생략');
      }
    }
    const ids = uniq(picked);
    if (!ids.length) return empty('none', '적합한 자료 없음');
    const envs = uniq(targets),
      combo = envs.length > 1 || (mv && panel);
    const budget = Math.min(
      combo ? rules.compound_chars : rules.normal_chars,
      Number.isFinite(opts.maxChars) ? Math.max(0, opts.maxChars) : 8000,
    );
    const order = { warning: 0, explicit: 1, auto: 2 };
    const priority = (id) =>
      index.get(id).selection === 'warning'
        ? 0
        : /^(th\.(read|events)|pt\.stage|frame\.layout)$/.test(id)
          ? 3
          : order[index.get(id).selection];
    const sorted = [...ids].sort((a, b) => priority(a) - priority(b));
    const prefix =
      [
        '# Lampkeeper · ' + catalog.version + ' · compatibility 1.1',
        'Target: ' + envs.join(', '),
        'Reference only. Respect the host API and keep execution contexts separate.',
        ...uniq(notes),
      ].join('\n') + '\n';
    const used = [],
      examples = [],
      fixedReasons = skip.length;
    let text = prefix;
    for (const id of sorted) {
      const q = index.get(id),
        loc = q.targets.filter((k) => envs.includes(k)).join(' / ');
      const section =
        '\n## ' +
        id +
        ' | ' +
        loc +
        ' | ' +
        q.evidence +
        '\n' +
        q.signature +
        '\n' +
        q.reference_en +
        '\nLimit: ' +
        q.avoid_en +
        '\n';
      if (text.length + section.length <= budget) {
        used.push(id);
        text += section;
      } else skip.push('분량 제한 · ' + q.title_ko);
    }
    if (used.length !== ids.length) {
      // Prefer full coverage of contracts and limitations over optional explanatory paragraphs.
      const compact =
        prefix +
        sorted
          .map((id) => {
            const q = index.get(id);
            return (
              '\n## ' +
              id +
              ' | ' +
              q.targets.filter((k) => envs.includes(k)).join(' / ') +
              ' | ' +
              q.evidence +
              '\n' +
              q.signature +
              '\nLimit: ' +
              q.avoid_en +
              '\n'
            );
          })
          .join('');
      if (compact.length > budget) return empty('clarify', '자료가 길어 범위를 좁혀 주세요');
      text = compact;
      used.splice(0, used.length, ...sorted);
      skip.splice(fixedReasons);
      skip.push('분량 제한 · 상세 문단 생략');
    }
    for (const f of uniq(wanted)) {
      const lang = { html: 'html', mjs: 'js', json: 'json', ejs: 'text' }[f.split('.').pop()];
      const segment =
        '\n## Example · ' +
        (f === 'settings.mjs' ? 'index.js' : f) +
        '\n\x60\x60\x60' +
        lang +
        '\n' +
        catalog.examples[f].trimEnd() +
        '\n\x60\x60\x60\n';
      if (text.length + segment.length <= budget) {
        examples.push(f);
        text += segment;
      } else skip.push('분량 제한 · ' + f);
    }
    if (!checks.length)
      checks = referenceChecks(
        used.map((id) => index.get(id)),
        envs,
      );
    const once = hit(/이번만|이번에만|이번 한 번/);
    const memory =
      old && platform === old.platform && ((styleOnly && inherits) || (once && off.size && inherits))
        ? old
        : { platform, topics, cards: used, examples, calls: carryCalls(calls) };
    return {
      status: 'selected',
      checks,
      platform,
      topics,
      title:
        caption[platform] + ' · ' + (styleOnly ? '화면 꾸미기' : topics.map((t) => names[t]).join(' + ')),
      targets: envs,
      scores,
      reasons,
      excluded: skip,
      warnings: uniq(warnings),
      cards: used,
      examples,
      text,
      characters: text.length,
      budget,
      memory,
    };
  }
  return select;
}


const DATA = {
  "format": "lampkeeper.core",
  "version": "1.0.0",
  "routing": {
    "enabled": true,
    "policy": "local-v1",
    "target_must_match": true,
    "weights": {
      "explicit": 6,
      "feature_pair": 4,
      "matching_structure": 2,
      "same_task_edit": 3,
      "broad_word": 1
    },
    "direct_signals": "max once per topic",
    "threshold_auto": 4,
    "threshold_suggest": 2,
    "normal_chars": 4000,
    "compound_chars": 8000,
    "prior_file_cap": 3000,
    "exclude_first": true,
    "never_execute_examples": true
  },
  "cards": [
    {
      "id": "frame.layout",
      "title_ko": "상태창과 정규식의 경계",
      "targets": [
        "dl.frame",
        "st.frame"
      ],
      "keywords": [
        "상태창",
        "HTML",
        "iframe",
        "메시지",
        "화면",
        "렌더링"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "Fenced html document with <body>…</body>",
      "reference_en": "One scripted screen per message is a portable baseline. In a regex replacement emit the complete html fence. Bind events inside that frame after its elements exist. Use a small inline fragment for plain text styling only.",
      "avoid_en": "Raw script tags in a plain replacement may be dropped. Keep CSS local. Insert names and item labels with textContent.",
      "acceptance_en": "Inspect a real rendered message at 360 and 800 px. No horizontal scroll or duplicate screen.",
      "usage_ko": "단순 문구는 인라인으로, 버튼·이벤트가 있으면 본문이 있는 HTML 화면으로 분리한다. 예제 파일을 넣을 때 html 코드 블록으로 감싼다.",
      "sources": [
        "panel",
        "thcur"
      ],
      "example": null
    },
    {
      "id": "frame.id",
      "title_ko": "현재 화면과 최신 메시지",
      "targets": [
        "dl.frame",
        "st.frame"
      ],
      "keywords": [
        "메시지ID",
        "이전턴",
        "최신턴",
        "현재메시지",
        "getCurrentMessageId"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "getCurrentMessageId() → number  |  getLastMessageId() → number",
      "reference_en": "The first ID belongs to the message hosting this frame. The second follows the end of the chat. Capture the host ID for an anchored display. Fetch it again when refreshing after a structural change.",
      "avoid_en": "An older screen must not silently start showing the last reply. Never call the host-ID helper from a background script.",
      "acceptance_en": "With IDs 4 and 5 showing different values, the frame at 4 must display 4’s data.",
      "usage_ko": "특정 턴의 기록은 그 화면의 ID로 고정한다. 최근 수치가 필요한 상단 대시보드와 구분한다.",
      "sources": [
        "thcur",
        "frame"
      ],
      "example": null
    },
    {
      "id": "th.read",
      "title_ko": "변수 범위와 읽기",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "변수",
        "조회",
        "getVariables",
        "chat",
        "message",
        "stat_data"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "getVariables({type:'chat'}) → object  |  getVariables({type:'message', message_id:id}) → object",
      "reference_en": "Choose one scope per field. Chat state is shared across that chat. Message state follows the chosen swipe. Use explicit IDs for message reads. Treat returned data as a snapshot. Preserve zero and handle missing fields separately.",
      "avoid_en": "Reading a variable never creates an MVU schema. Editing the returned object alone does not establish persistence.",
      "acceptance_en": "Use zero, a missing key and two different swipes. A missing field should be distinguishable from zero.",
      "usage_ko": "채팅 변수와 메시지 변수를 섞지 않는다. 숫자 0은 정상 값이며, 값이 없을 때만 미설정 표시를 한다.",
      "sources": [
        "thvar",
        "vars",
        "swipe"
      ],
      "example": null
    },
    {
      "id": "th.messages",
      "title_ko": "메시지 본문과 후보",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "메시지기록",
        "조회",
        "스와이프",
        "getChatMessages"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "getChatMessages(range, options?) → ChatMessage[]",
      "reference_en": "For a single ID, read getChatMessages(id)[0] and guard a missing row. A numeric -1 selects the last message. The default view exposes the selected swipe. Inspect the overload before enabling include_swipes.",
      "avoid_en": "The DreamLand frame may hold a partial history. An empty result is not proof that a message was deleted. Template getChatMessages has a different contract.",
      "acceptance_en": "Check an empty chat, one message, an unavailable old message and a swipe change.",
      "usage_ko": "빈 배열을 먼저 처리한다. 전체 대화의 모든 과거 메시지가 화면 안에 있다고 가정하지 않는다.",
      "sources": [
        "thmsg",
        "msgs",
        "ptmsgs"
      ],
      "example": null
    },
    {
      "id": "th.events",
      "title_ko": "변경 감지와 정리",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "이벤트",
        "스와이프",
        "갱신",
        "중복",
        "eventOn",
        "MESSAGE_SWIPED"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "eventOn(type, listener) → {stop()}  |  eventRemoveListener(type, sameListener)",
      "reference_en": "Register once, render once immediately, then read fresh state on relevant events. Pair each registration with its stop method on teardown. MESSAGE_SWIPED and MESSAGE_RECEIVED are separate events. Verify delivery in the target host.",
      "avoid_en": "Do not re-register during each redraw or change state inside a display-only refresh. Event arrival alone is not a guarantee that an external updater has finished.",
      "acceptance_en": "After three refreshes a single event must produce one redraw. After disposal it must produce none.",
      "usage_ko": "스와이프와 새 답변을 나눠 처리한다. 구독은 한 번만 만들고 화면을 닫을 때 해제한다.",
      "sources": [
        "thevent",
        "events"
      ],
      "example": null
    },
    {
      "id": "th.write",
      "title_ko": "한 필드만 수정하기",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "저장",
        "수정",
        "updateVariablesWith",
        "replaceVariables"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "updateVariablesWith(updater,{type:'chat'})  |  replaceVariables(table, options)",
      "reference_en": "Use a synchronous updater that returns the complete table with just the owned field changed. Example for a dedicated display preference: updateVariablesWith(v => ({...v, lkCompact:true}), {type:\"chat\"}). Use replaceVariables only for an intentional full replacement.",
      "avoid_en": "Never replace a shared table with a single partial field. A local update in DreamLand can precede the parent save. Do not assume an awaited local return proves disk persistence.",
      "acceptance_en": "Check that an unrelated field survives and the edited value remains after reopening. Verify isolation in another chat.",
      "usage_ko": "쓰기 요청이 있을 때만 고른다. 표시 설정은 전용 키로 분리하고 다른 값과 MVU 데이터를 보존한다.",
      "sources": [
        "thwrite",
        "vars"
      ],
      "example": null
    },
    {
      "id": "script.button",
      "title_ko": "스크립트 버튼 연결",
      "targets": [
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "스크립트버튼",
        "단축버튼",
        "getScriptButtons",
        "getButtonEvent"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "getScriptButtons() → ScriptButton[]  |  getButtonEvent(name) → string",
      "reference_en": "For an enabled script with a preconfigured named button, verify the exact button name in the list and subscribe with eventOn(getButtonEvent(name), handler). Keep the subscription handle. DreamLand may need its additional Helper module.",
      "avoid_en": "A script button belongs to its script. A button rendered inside an HTML message uses DOM click handling. Avoid legacy eventOnButton.",
      "acceptance_en": "One click runs the handler once. A disabled or missing button leaves all other script buttons untouched.",
      "usage_ko": "스크립트에 이미 정의된 버튼만 연결한다. 메시지 HTML의 버튼에는 일반 클릭 이벤트를 쓴다.",
      "sources": [
        "thbuttons",
        "thevent",
        "extras",
        "dlscript"
      ],
      "example": null
    },
    {
      "id": "th.command",
      "title_ko": "버튼으로 명령 실행",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "슬래시",
        "명령",
        "triggerSlash",
        "전송",
        "버튼"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "await triggerSlash(command) → pipe result",
      "reference_en": "Only on an explicit user gesture, dispatch a fixed, verified command. Disable the button while the request is pending and restore it in finally. Keep local tab changes as DOM operations.",
      "avoid_en": "Do not concatenate untrusted item names into a command. Sending a user action and requesting model generation have separate side effects.",
      "acceptance_en": "Check cancel, missing command, rejection and rapid double taps. Preview must not post to the real chat.",
      "usage_ko": "단순 탭 이동과 실제 대화 전송을 분리한다. 전송·생성 기능을 명시한 경우에만 호출한다.",
      "sources": [
        "thslash",
        "frame"
      ],
      "example": null
    },
    {
      "id": "th.world",
      "title_ko": "월드북 읽기",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "월드북",
        "로어북",
        "getWorldbook",
        "항목검색"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "await getWorldbook(worldbook_name) → WorldbookEntry[]",
      "reference_en": "Resolve the exact book name, load once per operation, inspect entry identity and report zero or multiple matches. In a DreamLand message frame check that the additional module is available first.",
      "avoid_en": "Helper worldbook access, template getwi and Lampkeeper book tools have different inputs. Do not auto-create a missing book.",
      "acceptance_en": "Test a valid book, a duplicate title and a missing book. Leave every entry unchanged.",
      "usage_ko": "같은 제목의 항목이 여러 개라면 고유 식별자를 사용한다. 조회에 실패해도 책을 새로 만들지 않는다.",
      "sources": [
        "thbook",
        "extras",
        "startup"
      ],
      "example": null
    },
    {
      "id": "th.generate",
      "title_ko": "추가 모델 호출",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "추가생성",
        "generate",
        "generateRaw",
        "별도호출"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "await generate(config)  |  await generateRaw({ordered_prompts: …})",
      "reference_en": "generate uses preset context. generateRaw specifies an explicit prompt order. The default text response differs from the detailed response requested with should_return_reasoning. Check the selected overload before consuming the result.",
      "avoid_en": "This can spend tokens. Do not request generation during typing, initialization, redraws or ordinary reference selection. Do not expose connection secrets.",
      "acceptance_en": "Use a mock. Verify one action triggers at most one call and a failed call leaves no unfinished UI.",
      "usage_ko": "제작도감의 자료 선택에는 사용하지 않는다. 사용자가 별도의 AI 생성 기능을 요청한 경우에만 검토한다.",
      "sources": [
        "thgen",
        "thraw",
        "dlgen"
      ],
      "example": null
    },
    {
      "id": "th.inject",
      "title_ko": "일반 채팅의 프롬프트 삽입",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "injectPrompts",
        "프롬프트삽입",
        "주입",
        "해제"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "injectPrompts(prompts, {once:true}) → {uninject()}",
      "reference_en": "Each item has a unique id, position, depth, role and content. For a one-turn injection request once:true and keep the removal handle. Check actual positioning in the final ordinary chat request.",
      "avoid_en": "This is not Lampkeeper attachment delivery. Do not substitute the singular template function injectPrompt or silently persist a prompt.",
      "acceptance_en": "Inspect two consecutive outgoing chats. The second should contain no leftover one-shot content.",
      "usage_ko": "대상은 일반 채팅이다. 등불지기의 제작 자료를 이 방식으로 전달한다고 가정하지 않는다.",
      "sources": [
        "thinject",
        "extras",
        "guide"
      ],
      "example": null
    },
    {
      "id": "dl.gates",
      "title_ko": "격리된 화면에서 금지되는 기능",
      "targets": [
        "dl.frame",
        "dl.script"
      ],
      "keywords": [
        "권한",
        "getModelList",
        "replaceScriptTrees",
        "registerVariableSchema",
        "getProxyPresetNames"
      ],
      "evidence": "restricted",
      "selection": "warning",
      "signature": "DreamLand Helper capability boundaries",
      "reference_en": "getModelList and replaceScriptTrees require an authorized script context. A message frame cannot call them. getScriptTrees may yield an empty fallback there. registerVariableSchema is a no-op in the base shim. getProxyPresetNames returns a fixed empty list.",
      "avoid_en": "Do not infer functionality from the fixed version string or a method name. Do not switch to a privileged script without an explicit design decision.",
      "acceptance_en": "No restricted API appears in message code. Unsupported schema and proxy queries yield an explanation.",
      "usage_ko": "동일한 함수명이 보이더라도 실제 동작과 권한을 확인한다. 금지한 호출은 생성 코드에 넣지 않는다.",
      "sources": [
        "sandbox",
        "frame",
        "extras"
      ],
      "example": null
    },
    {
      "id": "mvu.owner",
      "title_ko": "변수의 주인과 데이터 형태",
      "targets": [
        "dl.frame",
        "st.frame",
        "dl.script",
        "st.script",
        "dl.template"
      ],
      "keywords": [
        "MVU",
        "stat_data",
        "schema",
        "상태창",
        "호감도"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "Example field: stat_data.affinity = 50",
      "reference_en": "For a card using MVU, the state updater owns changes; the screen and template only read. In DreamLand a recognized MVU message has both stat_data and schema. A read-only display can tolerate partial data without classifying it as initialized MVU. Inspect one selected swipe before choosing a path.",
      "avoid_en": "Do not create a second chat-level copy. A legacy [value, description] pair needs explicit unwrapping. A raw array of items is not a pair.",
      "acceptance_en": "Verify the owner, type and path on the same swipe at 0 and 50. Repeat after switching candidates.",
      "usage_ko": "MVU로 이미 관리 중인 값만 읽는다. 숫자형과 [값, 설명] 형식을 구별한다. 이 자료의 연결 예제는 숫자형을 기준으로 한다.",
      "sources": [
        "mvu",
        "swipe",
        "thvar"
      ],
      "example": null
    },
    {
      "id": "mvu.init",
      "title_ko": "초기화와 갱신 경로",
      "targets": [
        "dl.frame",
        "dl.script",
        "dl.template"
      ],
      "keywords": [
        "InitVar",
        "초기화",
        "갱신",
        "규칙",
        "JSONPatch"
      ],
      "evidence": "source",
      "selection": "explicit",
      "signature": "[InitVar] content: {\"affinity\": 49, \"inventory\": {\"ticket\": 1, \"map\": 0}}",
      "reference_en": "For a new DreamLand MVU setup, place initial data in a disabled [InitVar] lore entry. Match the existing update format and schema. For an existing numeric key the relative patch path is /affinity. A screen reads the resulting stat_data.affinity. First test a change from 49 to 50 on a copy.",
      "avoid_en": "Do not nest stat_data in the initial object or use /stat_data/affinity in a relative patch. Do not reset an existing chat to test a repair.",
      "acceptance_en": "The initial state must exist before patching. Change the numeric field once. The other fields stay unchanged.",
      "usage_ko": "새 카드 초기값 예시다. 기존 대화는 초기화하지 말고 원래 구조와 규칙을 먼저 확인한다.",
      "sources": [
        "dlmvu",
        "mvu"
      ],
      "example": null
    },
    {
      "id": "mvu.ready",
      "title_ko": "MVU 준비 시점과 대체 표시",
      "targets": [
        "dl.script",
        "st.script"
      ],
      "keywords": [
        "Mvu",
        "초기화대기",
        "waitGlobalInitialized"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "await waitGlobalInitialized('Mvu')",
      "reference_en": "When an authorized script really depends on Mvu, wait before accessing Mvu. Distinguish a temporarily missing snapshot from a non-MVU chat. A display that only reads Helper snapshots can render a neutral placeholder immediately.",
      "avoid_en": "Do not block the entire UI waiting for variables in a chat with no MVU. Never launch a second updater just to fill a missing display.",
      "acceptance_en": "Test no MVU, slow initialization and a switch to another chat. Ignore stale work after the switch.",
      "usage_ko": "MVU 객체를 호출하는 스크립트만 초기화를 기다린다. 읽기 화면은 값이 없을 때도 빈칸 대신 상태를 보여 준다.",
      "sources": [
        "thglobal",
        "thmvu",
        "frame"
      ],
      "example": null
    },
    {
      "id": "dl.lookup",
      "title_ko": "값을 찾는 순서",
      "targets": [
        "dl.template"
      ],
      "keywords": [
        "getvar",
        "getGlobalVar",
        "채팅변수",
        "전역변수",
        "기본값"
      ],
      "evidence": "tested",
      "selection": "auto",
      "signature": "getvar('affinity')  |  getGlobalVar('season')",
      "reference_en": "In the standard DreamLand tpl path a chat own key wins. Otherwise, if connected, the message hook consults the latest message carrying a variables object on its selected swipe in the open chat. A global read is separate. Use a single key. For a numeric fallback: <%- getvar('affinity') ?? 0 %>.",
      "avoid_en": "An unrelated newer variables object may shadow older data. The aliases getMessageVar and getLocalVar do not force distinct scopes here. Do not pass an options object.",
      "acceptance_en": "Check missing, zero, a global key, and a same-name chat key shadowing a message key.",
      "usage_ko": "기본 템플릿의 조회는 채팅 키가 우선이다. 같은 이름이 없을 때 활성 대화에서 가장 최근에 변수 객체가 있는 메시지를 찾는다. 전역은 별도로 읽는다.",
      "sources": [
        "tpl",
        "fn",
        "link",
        "latest"
      ],
      "example": null
    },
    {
      "id": "dl.condition",
      "title_ko": "단순 조건부 문구",
      "targets": [
        "dl.template"
      ],
      "keywords": [
        "if",
        "else",
        "EJS",
        "호감도",
        "조건",
        "말투",
        "분기"
      ],
      "evidence": "tested",
      "selection": "auto",
      "signature": "<% if ((getvar('affinity') ?? 0) >= 50) { %>Speak warmly.<% } else { %>Keep a formal tone.<% } %>",
      "reference_en": "Use a single non-empty numeric key owned by the chat in this example. The boundary includes 50. Text outside the code tags becomes prompt content. Use neutral fallback language when a missing value is meaningful.",
      "avoid_en": "Do not use this top-level key for a nested MVU field. Do not assume ordinary JavaScript escaping or short-circuit behavior.",
      "acceptance_en": "Inspect the rendered prompt at 49, 50 and missing. Exactly one tone instruction remains.",
      "usage_ko": "일반 채팅 변수 예시다. 50을 포함하는지 검사하고 중첩 MVU 경로와 섞지 않는다.",
      "sources": [
        "eval",
        "tpl"
      ],
      "example": null
    },
    {
      "id": "dl.nested",
      "title_ko": "MVU와 로어북의 값 연결",
      "targets": [
        "dl.template"
      ],
      "keywords": [
        "MVU",
        "stat_data",
        "affinity",
        "호감도",
        "로어북",
        "상태창"
      ],
      "evidence": "tested",
      "selection": "auto",
      "signature": "getvar('stat_data')['affinity']",
      "reference_en": "Choose bracket indexing for object keys in this parser. For a missing root the bracket read yields undefined. Select this recipe only when affinity is a number. For a confirmed [number, description] pair read an additional [0] and change the screen reader to the same contract.",
      "avoid_en": "Do not use a dotted lookup string, dot property access or a second chat key named stat_data. The prompt reads the latest state; an older frame intentionally shows its own turn.",
      "acceptance_en": "Compare the latest frame and the rendered prompt at 49 and 50, with a missing key, and after swiping.",
      "usage_ko": "호감도를 담는 키가 stat_data 안에 있으면 대괄호로 읽는다. 배열형은 [0]이 필요하다. 화면과 로어북은 같은 자료형을 사용해야 한다.",
      "sources": [
        "expr",
        "tpl",
        "latest",
        "swipe"
      ],
      "example": "bond.ejs"
    },
    {
      "id": "dl.fallback",
      "title_ko": "실패해도 문구가 남는 구문",
      "targets": [
        "dl.template"
      ],
      "keywords": [
        "오류",
        "둘다출력",
        "for",
        "getwi",
        "setvar",
        "defaults",
        "EJS"
      ],
      "evidence": "restricted",
      "selection": "warning",
      "signature": "Base DreamLand template limits",
      "reference_en": "Use a single comparison, a read-only expression, a precomputed scalar or a separate lore entry. The parser may keep all literal text when it rejects one statement. The standard tpl path provides no write callbacks.",
      "avoid_en": "Do not emit for loops, getwi, incvar, object options, or state writes here. setvar can leave the value unchanged without reporting an error. No automatic assumption of @INJECT support.",
      "acceptance_en": "Search the final prompt for both branch texts and for unprocessed control tags. Check the actual stored value after a write attempt.",
      "usage_ko": "조건문 양쪽이 함께 남으면 해석 실패를 먼저 의심한다. setvar가 오류 없이 끝나도 저장되지 않을 수 있다.",
      "sources": [
        "eval",
        "fn",
        "tpl"
      ],
      "example": null
    },
    {
      "id": "dl.context",
      "title_ko": "호환 객체의 한계",
      "targets": [
        "dl.script"
      ],
      "keywords": [
        "EjsTemplate",
        "evalTemplate",
        "prepareContext",
        "스크립트"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "EjsTemplate.prepareContext(extra?)  |  EjsTemplate.evalTemplate(text)",
      "reference_en": "An initialized DreamLand compatibility object may supply these async methods. Its prepareContext lookup can read chat and global values. Its template evaluator uses a limited local/global environment. Feature-check at the correct scope and wait for initialization.",
      "avoid_en": "The base shim does not promise full ST-Prompt-Template exports or the ordinary tpl message fallback. Do not treat an object found in one frame as available in all frames.",
      "acceptance_en": "Check availability before use and provide plain text if absent.",
      "usage_ko": "스크립트에서 호출하는 호환 객체는 기본 템플릿의 조회 경로와 다르다. 원본 확장 전체가 설치된 것으로 판단하지 않는다.",
      "sources": [
        "context",
        "ptapi"
      ],
      "example": null
    },
    {
      "id": "pt.stage",
      "title_ko": "원본 템플릿 처리 단계",
      "targets": [
        "st.template"
      ],
      "keywords": [
        "EJS",
        "프롬프트템플릿",
        "ST-Prompt-Template",
        "생성",
        "렌더링"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "Prompt, response and render phases",
      "reference_en": "Check that Prompt Template is installed, enabled, and configured for the requested phase. Place behavior instructions in a prompt-producing field. Keep display formatting in the display path. Use trusted authored templates only.",
      "avoid_en": "Do not evaluate player text or arbitrary model output as code. A visually correct output does not prove the outgoing prompt changed.",
      "acceptance_en": "Inspect the final outgoing prompt and the on-screen result separately. Re-render once without a new request.",
      "usage_ko": "실리태번 원본의 처리 단계와 설정을 확인한다. 모델이 받는 문구와 화면에 보이는 문구는 별도로 검사한다.",
      "sources": [
        "ptsteps",
        "ptrender",
        "ptsettings"
      ],
      "example": null
    },
    {
      "id": "pt.read",
      "title_ko": "원본의 읽기 범위와 기본값",
      "targets": [
        "st.template"
      ],
      "keywords": [
        "getvar",
        "getLocalVar",
        "getMessageVar",
        "getGlobalVar",
        "scope",
        "defaults"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "getvar('affinity', {scope:'local', defaults:0}) → value",
      "reference_en": "The original extension supports options. A bare read uses cache by default. Use local for chat, global for shared data or message for a selected message. Specialized wrappers bind a scope. A read with noCache:true is useful for a fresh check.",
      "avoid_en": "Do not mutate a referenced object returned by a read. Do not transfer object options to the DreamLand base parser.",
      "acceptance_en": "Keep different local and global values under the same key. Only the chosen scope should affect the output.",
      "usage_ko": "원본은 필요할 때 scope와 defaults를 함께 지정한다. 로컬 변수와 전역 변수에 다른 값을 넣고 우선순위를 확인한다.",
      "sources": [
        "read",
        "bindings"
      ],
      "example": "st-tone.ejs"
    },
    {
      "id": "pt.write",
      "title_ko": "원본의 쓰기 범위와 중복 방지",
      "targets": [
        "st.template"
      ],
      "keywords": [
        "setvar",
        "setLocalVar",
        "setMessageVar",
        "setGlobalVar",
        "저장",
        "증가"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "setvar('affinity', value, {scope:'local'}) → option-dependent result",
      "reference_en": "Write only at a defined, intentional update point. The original write default is message, unlike the default read cache. Explicitly match read and write scopes. Prefer assigning a calculated value over repeating an increment when evaluation can recur.",
      "avoid_en": "A template can run more than once. Do not make a render, preview or repeated lore activation award points. Do not move message-specific progress into shared global state.",
      "acceptance_en": "Run the same operation twice and inspect the stored value, a second chat, and another swipe.",
      "usage_ko": "원본에서도 읽기와 쓰기 기본 범위가 다르다. 렌더링 때마다 호감도가 누적되지 않게 한다.",
      "sources": [
        "write",
        "read",
        "bindings"
      ],
      "example": null
    },
    {
      "id": "pt.world",
      "title_ko": "원본의 월드북 본문 조회",
      "targets": [
        "st.template"
      ],
      "keywords": [
        "getwi",
        "getWorldInfo",
        "월드북",
        "인용",
        "로어북"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "await getwi(bookName, titleOrUid, data?) → string",
      "reference_en": "In a trusted async template, resolve one known entry. Empty book name selects the primary book of the current card. An empty result needs a safe fallback. Example: <%- await getwi('Atlas', 'Arrival') %>.",
      "avoid_en": "Do not allow a book entry to include itself by title or through a cycle. This function reads content, not a Helper WorldbookEntry array.",
      "acceptance_en": "Test a known title, unknown title and a renamed book. Verify there is no duplicate insertion.",
      "usage_ko": "원본의 getwi는 문자열을 읽는다. Helper의 getWorldbook은 항목 배열을 반환한다.",
      "sources": [
        "wi",
        "bindings",
        "thbook"
      ],
      "example": null
    },
    {
      "id": "pt.chat",
      "title_ko": "같은 이름의 메시지 함수",
      "targets": [
        "st.template"
      ],
      "keywords": [
        "getChatMessages",
        "getChatMessage",
        "메시지",
        "본문",
        "조회"
      ],
      "evidence": "source",
      "selection": "explicit",
      "signature": "getChatMessages(count, role?) → string[]  |  getChatMessages(start, end, role?) → string[]",
      "reference_en": "Use the template-specific overload. For a count of two assistant responses, getChatMessages(2,'assistant') returns text values. Require enough history before indexing.",
      "avoid_en": "These rows are strings. Do not read .message or .swipes as if using Helper.",
      "acceptance_en": "Confirm text-only output with zero and two assistant messages.",
      "usage_ko": "템플릿의 동명 함수는 문자열 배열을 돌려준다. Helper의 메시지 객체 배열과 혼용하지 않는다.",
      "sources": [
        "ptmsgs",
        "thmsg"
      ],
      "example": null
    },
    {
      "id": "pt.inject",
      "title_ko": "원본의 삽입 방식 구분",
      "targets": [
        "st.template"
      ],
      "keywords": [
        "@INJECT",
        "GENERATE",
        "injectPrompt",
        "삽입"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "injectPrompt(key, prompt, order?, sticky?, uid?)",
      "reference_en": "The singular function stages content under a group key. Confirm the corresponding consumer. For placement through @INJECT, use the original feature settings and an inactive entry with the documented title syntax. Keep the placement rule separate from the content.",
      "avoid_en": "Do not mix this mechanism with Helper injectPrompts or duplicate the inclusion through another active entry. DreamLand base support is unconfirmed.",
      "acceptance_en": "Check the final role, order and count on two consecutive turns and with the feature disabled.",
      "usage_ko": "템플릿의 삽입 함수, 월드북 제목 기반 위치 지정, Helper 주입을 따로 구분한다.",
      "sources": [
        "ptinject",
        "ptposition",
        "ptsettings"
      ],
      "example": null
    },
    {
      "id": "pt.api",
      "title_ko": "다른 확장에서 원본 엔진 호출",
      "targets": [
        "st.extension"
      ],
      "keywords": [
        "EjsTemplate",
        "prepareContext",
        "evalTemplate",
        "외부호출"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "await globalThis.EjsTemplate.prepareContext(extra)  |  await globalThis.EjsTemplate.evalTemplate(code, context, options)",
      "reference_en": "Check the engine and both methods at the moment of use. Prepare a fresh context after a chat change. Evaluate only a trusted template. A missing dependency should leave the base extension functional.",
      "avoid_en": "Template-local helpers are not necessarily on the exported object. Never run attached or model-provided code automatically.",
      "acceptance_en": "Check installed, missing and disabled cases and a chat switch. Respect the extension authoring API restrictions.",
      "usage_ko": "다른 실리태번 확장에서 템플릿 엔진을 연동할 때만 고른다. 원본의 공개 메서드와 내부 함수를 구분한다.",
      "sources": [
        "ptapi",
        "ptcalls"
      ],
      "example": null
    },
    {
      "id": "dl.module",
      "title_ko": "DreamLand 독립 확장 구조",
      "targets": [
        "dl.extension"
      ],
      "keywords": [
        "드림랜드",
        "독립확장",
        "activate",
        "manifest",
        "index.js"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "export const manifest = {id, name, version, author, description}  |  export function activate(api)",
      "reference_en": "Use one index.js ES module with literal manifest values and no import statements for an installed single-file extension. Register on activation. Return cleanup for custom listeners, timers and nodes outside the managed API.",
      "avoid_en": "The DreamLand api object does not have api.getVariables. Do not use iframe globals, ST imports or direct writes to api.data.",
      "acceptance_en": "Inspect the proposal before applying it. Enable, disable and enable again without duplicating controls.",
      "usage_ko": "앱에 설치하는 확장은 한 파일과 activate(api)를 기준으로 한다. 등불지기의 독립 확장 검사를 우회하지 않는다.",
      "sources": [
        "ext",
        "api",
        "load",
        "check",
        "cmd"
      ],
      "example": null
    },
    {
      "id": "dl.store",
      "title_ko": "설정 저장과 대화별 구분",
      "targets": [
        "dl.extension"
      ],
      "keywords": [
        "저장",
        "설정",
        "api.store",
        "채팅별",
        "전역"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "await api.store.get(key, fallback)  |  await api.store.set(key, value)",
      "reference_en": "Storage is scoped to the extension. For a normal chat preference, include the chat.id captured at render time in the key. Validate data type, prevent overlapping saves, and restore the previous UI on failure.",
      "avoid_en": "The active roleplay chat ID is not the Lampkeeper conversation ID. Do not store raw messages, credentials or prompt history in settings.",
      "acceptance_en": "Set a preference in A, switch to B, then return to A. Simulate a rejected save.",
      "usage_ko": "앱 공통 설정과 일반 채팅별 설정을 분리한다. 이 ID를 등불지기의 제작 대화 ID로 사용하지 않는다.",
      "sources": [
        "api",
        "ext",
        "guide"
      ],
      "example": null
    },
    {
      "id": "dl.panel",
      "title_ko": "장면 패널의 설정 UI",
      "targets": [
        "dl.extension"
      ],
      "keywords": [
        "패널",
        "설정",
        "간단히보기",
        "api.panel"
      ],
      "evidence": "tested",
      "selection": "auto",
      "signature": "api.panel({id, title, icon, render(chat, msgs)})",
      "reference_en": "Return a DOM node from render immediately, then update its children when async storage resolves. Bind actions to that node. The local example uses an ordinary scene-drawer panel and a per-chat checkbox controlling a sample label.",
      "avoid_en": "An async render returns a Promise instead of a node. This panel is not an HTML screen embedded in every message.",
      "acceptance_en": "Without an open chat, show a short hint. A rejected save rolls back the checkbox. Check both compact and regular widths.",
      "usage_ko": "표시 예시 문구만 바뀌는 독립 패널이다. 실제 슬롯을 변경하는 코드와 분리해 참고한다.",
      "sources": [
        "api",
        "ext",
        "check"
      ],
      "example": "settings.mjs"
    },
    {
      "id": "dl.actions",
      "title_ko": "일반 채팅 입력과 이벤트",
      "targets": [
        "dl.extension"
      ],
      "keywords": [
        "일반채팅",
        "입력창",
        "api.on",
        "api.command",
        "composerAction",
        "prompt:ready"
      ],
      "evidence": "source",
      "selection": "explicit",
      "signature": "api.on('message:received', fn)  |  api.command(name, def)  |  api.composerAction(def)",
      "reference_en": "Choose one entry point for the requested behavior. message:received supplies msg and chat. A composer action receives the text area. A command belongs to the regular chat command system. The normal prompt hook is prompt:ready.",
      "avoid_en": "These hooks do not register a private Lampkeeper tool. Do not call api.chat.send or api.ai.quick just to select a reference.",
      "acceptance_en": "Only the selected entry point produces the side effect. Confirm proper cleanup on disable.",
      "usage_ko": "일반 채팅에서 실행되는 명령·입력창·프롬프트 이벤트다. 등불지기 제작 요청과 별도로 다룬다.",
      "sources": [
        "ext",
        "api",
        "guide",
        "input"
      ],
      "example": null
    },
    {
      "id": "st.module",
      "title_ko": "SillyTavern 독립 확장 구조",
      "targets": [
        "st.extension"
      ],
      "keywords": [
        "실리태번",
        "SillyTavern",
        "확장",
        "manifest.json",
        "getContext"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "SillyTavern.getContext() → current host context",
      "reference_en": "For a native ST extension use a manifest.json with display_name, js, author, version and the other required host fields. Supply the referenced index.js. Get a fresh context at use time. Resolve the selected character defensively in groups.",
      "avoid_en": "Do not copy DreamLand activate(api), api.panel or api.store into an ST extension. Do not assume every user installed Helper.",
      "acceptance_en": "Check the archive paths, loading without a selected character, a group chat and a switch to another chat.",
      "usage_ko": "실리태번용 패키지는 별도의 manifest.json과 진입 파일이 필요하다. DreamLand 전용 모듈 구조와 구분한다.",
      "sources": [
        "st",
        "stapi"
      ],
      "example": null
    },
    {
      "id": "st.settings",
      "title_ko": "SillyTavern 설정과 이벤트",
      "targets": [
        "st.extension"
      ],
      "keywords": [
        "extensionSettings",
        "saveSettingsDebounced",
        "eventSource",
        "설정"
      ],
      "evidence": "source",
      "selection": "auto",
      "signature": "const {extensionSettings, saveSettingsDebounced, eventSource, event_types} = SillyTavern.getContext()",
      "reference_en": "Namespace persistent extension preferences under a unique extensionSettings key. Save changes with saveSettingsDebounced(). When subscribing to eventSource.on(event_types.CHAT_CHANGED, handler), keep a handler reference and read a fresh context inside it.",
      "avoid_en": "Do not keep stale chat references, put secrets into settings, or use ordinary extension settings for per-swipe state.",
      "acceptance_en": "Settings survive reload. Switching chat does not create additional listeners.",
      "usage_ko": "실리태번 확장 설정과 채팅별 상태를 분리한다. 채팅이 바뀌면 최신 문맥을 다시 읽는다.",
      "sources": [
        "st",
        "stapi"
      ],
      "example": null
    },
    {
      "id": "st.optional",
      "title_ko": "다른 확장 기능의 선택적 연결",
      "targets": [
        "st.extension"
      ],
      "keywords": [
        "TavernHelper",
        "선택연동",
        "EjsTemplate",
        "getVariables"
      ],
      "evidence": "conditional",
      "selection": "explicit",
      "signature": "globalThis.TavernHelper  |  globalThis.EjsTemplate",
      "reference_en": "For an explicitly requested integration check object and exact method availability at use time. Keep a fallback with a concise dependency note. For code authored through Lampkeeper, verify that the target extension reference permits the call before emitting it.",
      "avoid_en": "These globals are separate dependencies. An iframe-only function is not automatically a method on the top-level helper. Do not bypass the built-in extension contract.",
      "acceptance_en": "Disable each dependency separately. The base extension remains usable and identifies the missing feature.",
      "usage_ko": "선택 연동은 객체와 메서드를 각각 확인한다. 등불지기 자체 참조에 없는 호출은 설명에만 남긴다.",
      "sources": [
        "thobj",
        "ptapi",
        "st",
        "cmd"
      ],
      "example": null
    },
    {
      "id": "guide.restore",
      "title_ko": "제작 대화의 참조 이력",
      "targets": [
        "guide"
      ],
      "keywords": [
        "이전작업",
        "이어서",
        "대화복원",
        "분기",
        "첨부"
      ],
      "evidence": "source",
      "selection": "explicit",
      "signature": "Bookkeeping unit: a sent Lampkeeper attachment",
      "reference_en": "Keep only topic IDs, platform, fields and a fresh opaque reference key. Reconstruct from matched, previously sent attachments in this conversation. Regenerate a small current reference; older attachments can be shortened to 3000 characters. Ignore unmatched, expired and unsent drafts.",
      "avoid_en": "The public extension contract exposes no dedicated Lampkeeper conversation getter here. Do not infer ownership from title, current roleplay chat or imported file names alone.",
      "acceptance_en": "New conversation starts empty. A branch inherits only the selected prefix. A canceled send cannot change memory.",
      "usage_ko": "향후 자동 선택기 설계용 항목이다. 독립 확장이 실제로 설치되거나 기억 기능이 켜지는 자료는 아니다.",
      "sources": [
        "guide",
        "input",
        "attach",
        "branch",
        "api"
      ],
      "example": null
    },
    {
      "id": "guide.boundary",
      "title_ko": "첨부 한도와 전송 제어",
      "targets": [
        "guide"
      ],
      "keywords": [
        "첨부",
        "누락",
        "한도",
        "중복전송"
      ],
      "evidence": "source",
      "selection": "explicit",
      "signature": "One compact text reference per request",
      "reference_en": "For the pinned build, six files fit per message and up to 30000 characters per text file. Preserve user files, verify the exact reference chip, and send once after all reading completes. Pause on changed text, a different conversation, timeout or a removed chip.",
      "avoid_en": "Attachments are reference material. They do not override the built-in extension API or provide a new runtime. Do not silently replace user files.",
      "acceptance_en": "Exercise rapid Enter, composition input, six user files and conversation changes while pending.",
      "usage_ko": "자동 참조를 구현할 때만 쓰는 기준이다. 일반적인 캐릭터·확장 제작에는 첨부하지 않는다.",
      "sources": [
        "guide",
        "attach",
        "input",
        "cmd"
      ],
      "example": null
    }
  ],
  "examples": {
    "bond.ejs": "<% const score = getvar('stat_data')['affinity']; %>\n<% if (score == null) { %>Keep a neutral tone until the relationship is established.<% } else if (score >= 50) { %>Use a warm, familiar tone.<% } else { %>Keep a respectful distance.<% } %>\n",
    "status.html": "<body>\n<style>\nbody{margin:0;font:15px/1.5 var(--dl-font,system-ui);color:var(--dl-text,#273544)}\nsection{background:var(--dl-surface,#f3f5fa);border:1px solid var(--dl-line,#d2ddeb);padding:14px 16px;border-radius:14px}\nheader{display:flex;justify-content:space-between;align-items:center;gap:10px}\nstrong{font-size:18px;font-variant-numeric:tabular-nums}\nprogress{width:100%;height:12px;accent-color:var(--dl-accent,#126e75)}\n</style>\n<section aria-label=\"관계 상태\">\n<header><span>호감도</span><strong id=\"score\" aria-live=\"polite\">미설정</strong></header>\n<progress id=\"bar\" aria-label=\"호감도\" max=\"100\" hidden></progress>\n</section>\n<script>\n(() => {\n  const score = document.getElementById('score');\n  const bar = document.getElementById('bar');\n  function render() {\n    let n;\n    try {\n      const id = getCurrentMessageId();\n      n = getVariables({type:'message', message_id:id})?.stat_data?.affinity;\n    } catch { n = undefined; }\n    const ok = Number.isFinite(n) && n >= 0 && n <= 100;\n    score.textContent = ok ? String(n) + ' / 100' : (n == null ? '미설정' : '값 확인 필요');\n    bar.hidden = !ok;\n    if (ok) bar.value = n;\n  }\n  render();\n  if (typeof eventOn === 'function' && typeof tavern_events !== 'undefined') {\n    const subs = [tavern_events.MESSAGE_SWIPED, tavern_events.MESSAGE_RECEIVED]\n      .filter(Boolean).map(type => eventOn(type, render));\n    window.addEventListener('pagehide', () => subs.forEach(sub => sub?.stop?.()), {once:true});\n  }\n})();\n</script>\n</body>\n",
    "inventory.html": "<body>\n<style>\nbody{margin:0;color:var(--dl-text,#26394b);font:15px/1.5 var(--dl-font,system-ui)}\nsection{background:var(--dl-surface,#f6f6f1);padding:12px;border-radius:12px}\nbutton{width:100%;display:flex;justify-content:space-between;min-height:44px;align-items:center;padding:8px;border:0;background:none;color:inherit;font:inherit;cursor:pointer}\nbutton:focus-visible{outline:2px solid var(--dl-accent,#166159)}\nul{margin:0;padding:0;list-style:none}li{padding:10px 8px;border-top:1px solid var(--dl-line,#d4dbdd);overflow-wrap:anywhere}\n</style>\n<section>\n<button type=\"button\" aria-expanded=\"false\" aria-controls=\"items\" id=\"toggle\"><b>소지품</b><span>펼치기</span></button>\n<ul id=\"items\" hidden></ul>\n</section>\n<script>\n(() => {\n  const list = document.getElementById('items');\n  const button = document.getElementById('toggle');\n  const names = new Map([['ticket','승차권'],['map','지도']]);\n  function line(s) {\n    const row = document.createElement('li');\n    row.textContent = s;\n    list.append(row);\n  }\n  function draw() {\n    list.replaceChildren();\n    if (list.hidden) return;\n    let inv;\n    try {\n      const id = getCurrentMessageId();\n      inv = getVariables({type:'message', message_id:id})?.stat_data?.inventory;\n    } catch { inv = null; }\n    if (!inv || typeof inv !== 'object' || Array.isArray(inv)) return line('소지품 정보 없음');\n    for (const [k,v] of Object.entries(inv)) {\n      if (Number.isSafeInteger(v) && v > 0) line((names.get(k) || k) + ' × ' + v);\n    }\n    if (!list.childElementCount) line('가방이 비었어요');\n  }\n  button.addEventListener('click', () => {\n    list.hidden = !list.hidden;\n    button.setAttribute('aria-expanded', String(!list.hidden));\n    button.querySelector('span').textContent = list.hidden ? '펼치기' : '접기';\n    draw();\n  });\n  if (typeof eventOn === 'function' && typeof tavern_events !== 'undefined') {\n    const sub = eventOn(tavern_events.MESSAGE_SWIPED, draw);\n    window.addEventListener('pagehide', () => sub?.stop?.(), {once:true});\n  }\n})();\n</script>\n</body>\n",
    "st-tone.ejs": "<% const affinity = getvar('affinity', {scope:'local', defaults:0}); %>\n<% if (affinity >= 50) { %>Use a warm, familiar tone.<% } else { %>Keep a respectful distance.<% } %>\n",
    "settings.mjs": "export const manifest = {id:'lk-view-pref', name:'표시 설정 예제', version:'1.0.0', author:'Lampkeeper', description:'대화별 간단히 보기 설정 예시'};\nexport function activate(api) {\n  api.panel({\n    id:'lk-pref', title:'표시 설정', icon:'gear',\n    render: (chat) => {\n      const box = document.createElement('div');\n      if (!chat?.id) { box.textContent='먼저 대화를 열어 주세요.'; return box; }\n      const key = 'compact:' + chat.id;\n      const label = document.createElement('label');\n      const input = document.createElement('input');\n      input.type = 'checkbox';\n      input.disabled = true;\n      label.append(input, ' 간단히 보기');\n      const sample = document.createElement('p');\n      const draw = () => { sample.textContent = input.checked ? '호감도 50' : '호감도 50 / 100 · 표시 예시'; };\n      box.append(label, sample);\n      api.store.get(key, false).then(value => {\n        input.checked = value === true;\n        input.disabled = false;\n        draw();\n      }).catch(() => { sample.textContent='설정을 읽지 못했어요.'; });\n      input.addEventListener('change', async () => {\n        const value = input.checked;\n        input.disabled = true;\n        try { await api.store.set(key, value); }\n        catch { input.checked = !value; api.toast('설정을 저장하지 못했어요.', 'err'); }\n        finally { draw(); input.disabled = false; }\n      });\n      return box;\n    }\n  });\n}\n",
    "InitVar.json": "{\n  \"affinity\": 49,\n  \"inventory\": {\n    \"ticket\": 1,\n    \"map\": 0\n  }\n}\n"
  },
  "sources": {
    "DL": {
      "repository": "geminibug2026/DreamLand",
      "commit": "6b01338d4eb7d3402d3aeebaedfbed3dd7e6d136"
    },
    "TH": {
      "repository": "N0VI028/JS-Slash-Runner",
      "commit": "9ae1ea4f1f9800ed559fe16b03b9d5045d9d4070"
    },
    "PT": {
      "repository": "zonde306/ST-Prompt-Template",
      "commit": "49bc7edb87fa41f2283d5eec31c91a73ce9338dd"
    }
  }
};

const LK_PAGE_CSS = ".lkp {\n  --face: var(--surface, #fff);\n  --ink: var(--text, #151519);\n  --sub: color-mix(in srgb, var(--ink) 70%, var(--face));\n  --edge: color-mix(in srgb, var(--ink) 17%, var(--face));\n  --wash: color-mix(in srgb, var(--ink) 4%, var(--face));\n  --em: color-mix(in srgb, var(--ink) 62%, #926729);\n  --tint: color-mix(in srgb, #dcba73 18%, var(--face));\n  max-width: 1080px;\n  margin: auto;\n  color: var(--ink);\n  padding: 28px 26px 100px;\n  line-height: 1.58;\n  font-size: 14px;\n  font-family: var(--font, sans-serif);\n  word-break: keep-all;\n  overflow-wrap: anywhere;\n  container-type: inline-size;\n}\n.lkp * {\n  box-sizing: border-box;\n  min-width: 0;\n}\n.lkp [hidden] {\n  display: none !important;\n}\n.lkp :is(button, select, textarea, input) {\n  font: inherit;\n  line-height: 1.45;\n  box-shadow: none;\n  color: inherit;\n  border: 1px solid var(--edge);\n  border-radius: 8px;\n  background: var(--face);\n  margin: 0;\n  text-align: left;\n}\n.lkp :is(select, textarea, input) {\n  width: 100%;\n  padding: 10px 12px;\n  min-height: 41px;\n}\n.lkp select {\n  appearance: auto;\n  cursor: pointer;\n}\n.lkp :is(button, summary, select, input, textarea, a):focus-visible {\n  outline: 2px solid var(--accent-ink, #775db8);\n  outline-offset: 2px;\n}\n.lkp button {\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 9px 13px;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 600;\n  min-height: 38px;\n}\n.lkp button:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.lkp button:hover:not(:disabled) {\n  background: var(--wash);\n  border-color: var(--sub);\n}\n.lkp .lkp-top {\n  position: relative;\n  isolation: isolate;\n  border-radius: 14px;\n  overflow: hidden;\n  background:\n    radial-gradient(ellipse at 78% 65%, #403626 0%, transparent 46%),\n    linear-gradient(125deg, #151519, #1b1b20);\n  color: #fcf5e5;\n  padding: 29px 35px;\n  min-height: 174px;\n}\n.lkp .lkp-stars {\n  position: absolute;\n  right: 0;\n  height: 100%;\n  top: 0;\n  z-index: -1;\n  pointer-events: none;\n}\n.lkp .lkp-tag {\n  font:\n    11px/1.4 'DM Mono',\n    monospace;\n  letter-spacing: 0.18em;\n  color: #e4c788;\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n.lkp .lkp-tag:before {\n  content: '';\n  width: 6px;\n  height: 6px;\n  transform: rotate(45deg);\n  background: #eccb85;\n}\n.lkp .lkp-heading {\n  font-size: 35px;\n  line-height: 1.25;\n  letter-spacing: -0.04em;\n  color: inherit;\n  margin: 12px 0 6px;\n  font-weight: 700;\n}\n.lkp .lkp-intro {\n  font-size: 14px;\n  color: #d9d4ca;\n  max-width: 63%;\n  margin: 0;\n}\n.lkp .lkp-nav {\n  display: flex;\n  align-items: center;\n  gap: 22px;\n  margin: 16px 0 18px;\n  border-bottom: 1px solid var(--edge);\n}\n.lkp .lkp-nav button {\n  border: 0;\n  border-bottom: 3px solid transparent;\n  border-radius: 0;\n  background: transparent;\n  padding: 11px 2px 12px;\n  color: var(--sub);\n  font-size: 14px;\n  white-space: nowrap;\n}\n.lkp .lkp-nav button[aria-pressed='true'] {\n  color: var(--ink);\n  border-color: var(--ink);\n  font-weight: 750;\n}\n.lkp .lkp-nav .lkp-open {\n  margin-left: auto;\n}\n.lkp .lkp-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  align-items: start;\n  gap: 18px;\n}\n.lkp .lkp-box {\n  border-radius: 13px;\n  padding: 22px 23px;\n  background: var(--face);\n  border: 1px solid var(--edge);\n  box-shadow: 0 2px 5px #00000004;\n}\n.lkp .lkp-h {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  font-weight: 720;\n  font-size: 18px;\n  letter-spacing: -0.025em;\n  padding: 0;\n  margin: 0 0 15px;\n}\n.lkp .lkp-h > span:first-child {\n  width: 25px;\n  height: 25px;\n  display: inline-grid;\n  place-items: center;\n  border: 1px solid color-mix(in srgb, #c49f53 52%, var(--edge));\n  background: var(--tint);\n  color: var(--em);\n  border-radius: 50%;\n  font: 600 12px/1 monospace;\n}\n.lkp .lkp-h small {\n  margin-left: auto;\n  letter-spacing: 0;\n  font-weight: 500;\n}\n.lkp small,\n.lkp .lkp-small {\n  display: block;\n  font-size: 12.5px;\n  color: var(--sub);\n  line-height: 1.6;\n}\n.lkp .lkp-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.lkp .lkp-fields {\n  display: flex;\n  gap: 12px;\n  margin: 17px 0 16px;\n}\n.lkp label {\n  flex: 1;\n  font-weight: 600;\n  font-size: 13px;\n  display: block;\n}\n.lkp label select {\n  margin-top: 6px;\n  font-weight: 500;\n}\n.lkp textarea {\n  resize: vertical;\n  font-size: 15px;\n  line-height: 1.65;\n  padding: 13px;\n  min-height: 125px;\n  display: block;\n}\n.lkp .lkp-samples {\n  margin: 11px 0 4px;\n  gap: 6px;\n}\n.lkp .lkp-samples button {\n  padding: 5px 9px;\n  min-height: 31px;\n  font-size: 12px;\n  color: var(--sub);\n  border-radius: 20px;\n}\n.lkp .lkp-samples button[aria-pressed='true'] {\n  background: var(--tint);\n  border-color: #bd965f99;\n  color: var(--em);\n}\n.lkp .lkp-main,\n.lkp .lkp-main:hover:not(:disabled) {\n  background: var(--ink);\n  color: var(--face);\n  border-color: var(--ink);\n  font-size: 14px;\n  min-height: 44px;\n  width: 100%;\n  padding: 12px;\n}\n.lkp .lkp-main:hover:not(:disabled) {\n  filter: brightness(1.35);\n}\n.lkp .lkp-muted {\n  padding-top: 10px;\n  text-align: center;\n}\n.lkp .lkp-note {\n  border-left: 3px solid #c19d5d;\n  color: var(--em);\n  padding: 11px 13px;\n  background: var(--tint);\n  border-radius: 3px 8px 8px 3px;\n  font-size: 14px;\n  margin: 0 0 14px;\n}\n.lkp .lkp-note b {\n  font-size: 15px;\n}\n.lkp .lkp-note small {\n  margin-top: 3px;\n}\n.lkp .lkp-list details {\n  border-bottom: 1px solid var(--edge);\n  padding: 0;\n}\n.lkp summary {\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 600;\n}\n.lkp .lkp-list summary {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 9px 0;\n  line-height: 1.45;\n}\n.lkp .lkp-list summary:after {\n  content: '+';\n  margin-left: auto;\n  font: 16px/1 monospace;\n  color: var(--sub);\n}\n.lkp .lkp-list details[open] summary:after {\n  content: '−';\n}\n.lkp .lkp-list small {\n  margin: 0 0 12px;\n}\n.lkp .lkp-chip {\n  color: var(--sub);\n  border-radius: 5px;\n  padding: 3px 6px;\n  background: var(--wash);\n  font: 500 11.5px/1.4 var(--font, sans-serif);\n  flex-shrink: 0;\n}\n.lkp .lkp-chip.limited {\n  background: color-mix(in srgb, #2ba880 15%, var(--face));\n  color: color-mix(in srgb, #148160 70%, var(--ink));\n}\n.lkp .lkp-chip.verify {\n  background: var(--tint);\n  color: var(--em);\n}\n.lkp .lkp-chip.exclude {\n  background: color-mix(in srgb, #cc694b 14%, var(--face));\n  color: color-mix(in srgb, #bf4b3d 67%, var(--ink));\n}\n.lkp .lkp-tools {\n  margin-top: 15px;\n  justify-content: flex-end;\n}\n.lkp .lkp-code {\n  padding: 11px 12px;\n  background: var(--wash);\n  font:\n    12px/1.65 ui-monospace,\n    monospace;\n  white-space: pre-wrap;\n  overflow: auto;\n  overflow-wrap: anywhere;\n  max-height: 38vh;\n  border-radius: 7px;\n}\n.lkp .lkp-gap {\n  margin-top: 15px;\n}\n.lkp .lkp-search {\n  grid-template-columns: minmax(205px, 30%) 1fr;\n}\n.lkp .lkp-options {\n  display: grid;\n  gap: 3px;\n  margin-top: 10px;\n  max-height: 52vh;\n  overflow: auto;\n}\n.lkp .lkp-options button {\n  display: block;\n  overflow-wrap: anywhere;\n  text-align: left;\n  background: transparent;\n  border-color: transparent;\n  font:\n    12px/1.45 ui-monospace,\n    monospace;\n  padding: 8px 9px;\n  width: 100%;\n}\n.lkp .lkp-options button[aria-pressed='true'] {\n  background: var(--tint);\n  color: var(--em);\n  font-weight: 700;\n}\n.lkp .lkp-fn {\n  font:\n    600 19px/1.4 ui-monospace,\n    monospace;\n  margin-bottom: 13px;\n}\n.lkp .lkp-cell {\n  display: grid;\n  grid-template-columns: 145px 1fr;\n  gap: 12px;\n  border-top: 1px solid var(--edge);\n  padding: 13px 0;\n}\n.lkp .lkp-cell:last-child {\n  padding-bottom: 0;\n}\n.lkp .lkp-cell b {\n  font-size: 13px;\n  display: block;\n  margin-bottom: 4px;\n}\n.lkp .lkp-cell a {\n  font-size: 12px;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  color: var(--sub);\n  margin-right: 9px;\n}\n.lkp .lkp-setting {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 0;\n  border-top: 1px solid var(--edge);\n}\n.lkp .lkp-setting > div {\n  flex: 1;\n}\n.lkp button[role='switch'] {\n  position: relative;\n  width: 44px;\n  height: 25px;\n  min-height: 25px;\n  background: var(--wash);\n  border-radius: 24px;\n  flex: none;\n}\n.lkp button[role='switch']:after {\n  content: '';\n  position: absolute;\n  left: 4px;\n  top: 4px;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--sub);\n}\n.lkp button[role='switch'][aria-checked='true'] {\n  background: #316c58;\n  border-color: #316c58;\n}\n.lkp button[role='switch'][aria-checked='true']:after {\n  left: 23px;\n  background: white;\n}\n.lkp .lkp-status {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  color: var(--sub);\n  font-size: 12.5px;\n  margin-top: 15px;\n}\n.lkp .lkp-status:before {\n  content: '';\n  background: #419d76;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.lkp .lkp-status[data-paused='true']:before {\n  background: #b18d56;\n}\n@media (max-width: 720px) {\n  .lkp {\n    padding: 15px 13px 96px;\n  }\n}\n@container (max-width:760px) {\n  .lkp .lkp-grid {\n    grid-template-columns: 1fr;\n    gap: 13px;\n  }\n  .lkp .lkp-options {\n    max-height: 180px;\n  }\n  .lkp .lkp-box {\n    padding: 17px;\n  }\n  .lkp .lkp-top {\n    min-height: 135px;\n    padding: 21px;\n  }\n  .lkp .lkp-stars {\n    right: -36px;\n    opacity: 0.8;\n  }\n  .lkp .lkp-heading {\n    font-size: 27px;\n  }\n  .lkp .lkp-intro {\n    font-size: 13px;\n    max-width: 64%;\n  }\n  .lkp .lkp-nav {\n    gap: 15px;\n    margin: 9px 0 13px;\n  }\n  .lkp .lkp-nav button {\n    font-size: 13px;\n  }\n  .lkp .lkp-cell {\n    grid-template-columns: 1fr;\n    gap: 6px;\n  }\n  .lkp .lkp-cell b {\n    display: inline;\n    margin-right: 9px;\n  }\n}\n@container (max-width:520px) {\n  .lkp .lkp-top {\n    padding: 20px 16px;\n  }\n  .lkp .lkp-stars {\n    height: 124px;\n    top: 12px;\n    right: -46px;\n  }\n  .lkp .lkp-intro {\n    max-width: 62%;\n  }\n  .lkp .lkp-tag {\n    letter-spacing: 0.1em;\n    font-size: 10px;\n  }\n  .lkp .lkp-nav {\n    gap: 10px;\n  }\n  .lkp .lkp-nav button {\n    padding-left: 0;\n    padding-right: 0;\n    font-size: 12px;\n  }\n  .lkp .lkp-h {\n    font-size: 16px;\n  }\n  .lkp .lkp-open {\n    letter-spacing: -0.04em;\n  }\n  .lkp .lkp-fields {\n    gap: 8px;\n  }\n  .lkp .lkp-h small {\n    font-size: 11.5px;\n  }\n}\n";

// Bundled as part of a single DreamLand extension. All variable text uses textContent.
function lampEmblem(parent) {
  const ns = 'http://www.w3.org/2000/svg';
  function shape(el, tag, attrs) {
    const n = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    el.append(n);
    return n;
  }
  const svg = shape(parent, 'svg', {
    class: 'lkp-stars',
    viewBox: '0 0 445 180',
    'aria-hidden': true,
    fill: 'none',
  });
  const light = shape(shape(svg, 'defs', {}), 'radialGradient', { id: 'lkp-glow' });
  for (const [o, v] of [
    [0, 0.36],
    [1, 0],
  ])
    shape(light, 'stop', { offset: o, 'stop-color': '#ffcf75', 'stop-opacity': v });
  shape(svg, 'circle', { cx: 282, cy: 90, r: 120, fill: 'url(#lkp-glow)' });
  const gold = '#e6c988';
  for (let i = 0; i < 85; i++) {
    const x = (i * 174.31) % 445,
      y = (i * i * 51.7 + 11) % 180;
    if (Math.hypot(x - 282, y - 90) < 51) continue;
    shape(svg, 'circle', {
      cx: x,
      cy: y,
      r: i % 9 === 1 ? 1.1 : 0.6,
      fill: '#fff0c4',
      opacity: (0.18 + 0.14 * (i % 5)) * Math.min(1, x / 130),
    });
  }
  const group = shape(svg, 'g', {
    transform: 'translate(282 90)',
    stroke: gold,
    'stroke-width': 0.9,
    'stroke-linejoin': 'round',
  });
  for (const [radius, opacity, dash] of [
    [61, 0.5, '1 4'],
    [74, 0.5, ''],
    [81, 0.25, ''],
    [113, 0.27, '3 6'],
  ])
    shape(group, 'circle', { r: radius, opacity, 'stroke-dasharray': dash });
  for (let i = 0; i < 60; i++)
    shape(group, 'path', {
      d: 'M0 -76v' + (i % 5 === 0 ? 8 : 3),
      transform: 'rotate(' + 6 * i + ')',
      opacity: 0.6,
    });
  shape(group, 'ellipse', { rx: 170, ry: 44, transform: 'rotate(-18)', stroke: gold, opacity: 0.45 });
  shape(group, 'path', {
    d: 'M-247 37L-191 -21 -142 -3 -117 -46 -78 -26 M85 30L123 10 148 39',
    opacity: 0.36,
  });
  for (const [x, y, r] of [
    [-191, -21, 5],
    [-142, -3, 3],
    [-117, -46, 7],
    [-75, 25, 6],
    [75, -26, 5],
    [123, 10, 7],
    [148, 39, 4],
    [43, 32, 4],
    [-44, -29, 4],
  ]) {
    shape(group, 'path', {
      transform: 'translate(' + x + ' ' + y + ') scale(' + r + ')',
      d: 'M0 -1Q.09 -.09 .84 0Q.09 .09 0 1Q-.09 .09 -.84 0Q-.09 -.09 0 -1Z',
      stroke: 'none',
      fill: gold,
    });
  }
  const lantern = shape(group, 'g', { 'stroke-width': 1.6, stroke: '#f2d69f', fill: '#231f1a' });
  shape(lantern, 'circle', { cy: -44, r: 6 });
  shape(lantern, 'path', {
    d: 'M-25 -18L-6 -37H6L25 -18Z M-28 -18H28V-13H-28Z M-18 30L-24 39H24L18 30Z M-22 26H22V30H-22Z',
  });
  shape(lantern, 'path', { d: 'M-20 -13L-16 26H16L20 -13Z', fill: '#523b23' });
  shape(lantern, 'path', { d: 'M-12 -13L-10 26H10L12 -13Z', fill: '#ffe9aa' });
  shape(lantern, 'path', {
    d: 'M0 -6Q1 6 8 7Q1 8 0 19Q-1 8 -8 7Q-1 6 0 -6Z',
    stroke: 'none',
    fill: '#98652b',
  });
  shape(lantern, 'path', { d: 'M-7 -18L-3 -37M7 -18L3 -37M0 39V49M-3 49H3', fill: 'none' });
}
function registerCatalogPage(api, context) {
  const { make, choose, lookup, prefs, update, transfer, stats, isLive } = context;
  api.style(LK_PAGE_CSS);
  let current = null;
  const button = (parent, label, fn, cls = '') => {
    const b = make('button', parent, label, cls);
    b.type = 'button';
    b.onclick = fn;
    return b;
  };
  const block = (parent, cls = '') => make('div', parent, '', cls);
  const small = (parent, t, cls = '') => make('small', parent, t, cls);
  const heading = (parent, i, text) => {
    const h = make('h2', parent, '', 'lkp-h');
    make('span', h, i);
    h.append(text);
    return h;
  };
  function menu(parent, title, choices) {
    const l = make('label', parent);
    make('span', l, title, 'field-label');
    const s = make('select', l);
    for (const [key, value] of Object.entries(choices)) s.add(new Option(value, key));
    return s;
  }
  function saveDoc(text) {
    const blob = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = blob;
    a.download = 'Lampkeeper-reference.md';
    a.click();
    setTimeout(() => URL.revokeObjectURL(blob), 1200);
  }
  function render(root) {
    if (!isLive()) return;
    const view = make('section', root, '', 'lkp');
    current = view;
    const hero = make('header', view, '', 'lkp-top');
    lampEmblem(hero);
    make('div', hero, 'LAMPKEEPER   /   1.2', 'lkp-tag');
    make('h1', hero, '제작도감', 'lkp-heading');
    make('p', hero, '등불지기에 보낼 자료를 고르고, 실행 환경에 맞는 함수를 확인하세요.', 'lkp-intro');
    const nav = block(view, 'lkp-nav');
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', '도감 메뉴');
    const pages = ['자료 선택', '함수 도감', '설정'].map(() => block(view));
    const status = block(view, 'lkp-status');
    status.setAttribute('role', 'status');
    function statusText() {
      status.dataset.paused = String(!prefs.auto);
      status.textContent =
        '자동 첨부 ' +
        (prefs.auto ? '켬' : '끔') +
        '　·　대화별 기억 ' +
        (prefs.remember ? '켬' : '끔') +
        '　·　' +
        DATA.cards.length +
        '개 자료';
      if (stats().error) status.append('　·　' + stats().error);
    }
    const tabs = ['자료 선택', '함수 도감', '설정'].map((label, i) => button(nav, label, () => show(i)));
    button(nav, '등불지기 열기 ↗', () => void transfer().catch(report), 'lkp-open');
    function report(e) {
      api.toast(e.message || '등불지기를 직접 열어 주세요.', 'warn');
    }
    let initialized = false;
    function show(i) {
      tabs.forEach((b, n) => {
        b.setAttribute('aria-pressed', String(i === n));
        pages[n].hidden = i !== n;
      });
      if (i === 1 && !initialized) {
        initializeSearch();
        initialized = true;
      }
      if (i === 2) settings();
      statusText();
    }
    const grid = block(pages[0], 'lkp-grid');
    const left = block(grid, 'lkp-box'),
      right = block(grid, 'lkp-box');
    const count = small(heading(left, '1', '제작 요청'), '');
    const request = make('textarea', left);
    request.setAttribute('aria-label', '제작 요청');
    request.rows = 4;
    request.placeholder = '제작할 기능을 입력하거나 아래 예시를 선택하세요.';
    const examples = [
      ['상태창', '호감도가 50 이상이면 말투를 바꾸고 메시지 아래에 상태창을 보여 줘.'],
      ['인벤토리', 'MVU 인벤토리를 접고 펼칠 수 있는 메시지 화면으로 만들어 줘.'],
      [
        'EJS 조건문',
        'EJS에서 getvar("affinity", {defaults:0})로 호감도를 읽고 조건에 따라 대사를 바꿔 줘.',
      ],
      ['독립 확장', '/확장 설정 패널에 글자 크기와 색상 설정을 저장해 줘.'],
    ];
    const row = block(left, 'lkp-row lkp-samples');
    small(row, '예시');
    const samples = examples.map(([title, text]) =>
      button(row, title, () => {
        request.value = text;
        analyze();
      }),
    );
    const fields = block(left, 'lkp-fields');
    const target = menu(fields, '대상 환경', {
      auto: '자동 감지',
      dl: 'DreamLand',
      st: 'SillyTavern',
      both: '두 환경 비교',
    });
    const topic = menu(fields, '제작 분야', {
      auto: '자동 선택',
      frame: '메시지 화면',
      inventory: '인벤토리',
      template: '조건부 문구',
      script: '스크립트',
      extension: '독립 확장',
      helper: 'Helper',
      mvu: 'MVU',
      guide: '등불지기 연결',
    });
    const carry = button(
      left,
      '등불지기 입력창으로 옮기기  →',
      async () => {
        if (carry.disabled) return;
        carry.disabled = true;
        try {
          await transfer(request.value, target.value, topic.value);
        } catch (e) {
          report(e);
        } finally {
          carry.disabled = !request.value.trim();
        }
      },
      'lkp-main',
    );
    const tip = small(left, '', 'lkp-muted');
    const index = new Map(DATA.cards.map((x) => [x.id, x]));
    function analyze() {
      const text = request.value;
      samples.forEach((b, i) => b.setAttribute('aria-pressed', String(text === examples[i][1])));
      count.textContent = text.length.toLocaleString('ko-KR') + '자';
      carry.disabled = !text.trim();
      tip.textContent = prefs.auto
        ? '자동 전송하지 않습니다. 최종 자료는 대화 설정에 따라 달라질 수 있습니다.'
        : '자동 첨부가 꺼져 있습니다. 요청문만 옮깁니다.';
      const result = choose(text, {
        platform: target.value,
        topic: topic.value,
        override: target.value !== 'auto',
      });
      right.replaceChildren();
      const h = heading(right, '2', '선택 결과');
      small(h, result.cards.length + '개 · ' + result.characters.toLocaleString('ko-KR') + '자');
      const title = block(right, 'lkp-note');
      make('b', title, text.trim() ? result.title : '제작 요청을 입력해 주세요.');
      if (!result.text) {
        small(title, '분야가 모호하거나 제외된 경우에는 도감 파일이 붙지 않습니다.');
        return;
      }
      small(
        title,
        result.examples.length ? '예제 ' + result.examples.length + '개 포함' : '핵심 참고 자료',
      );
      const list = block(right, 'lkp-list');
      for (const id of result.cards) {
        const c = index.get(id);
        const item = make('details', list),
          line = make('summary', item);
        const group = {
          dl: 'DL',
          st: 'ST',
          pt: 'EJS',
          mvu: 'MVU',
          guide: '연결',
          th: 'Helper',
          frame: '화면',
          script: '스크립트',
        }[id.split('.')[0]];
        make('span', line, group || id, 'lkp-chip');
        line.append(c.title_ko);
        small(item, c.usage_ko || c.reference_en);
        make('pre', item, c.signature, 'lkp-code');
      }
      if (result.checks.length) {
        const item = make('details', list);
        const n = result.checks.filter((x) => x.policy !== 'limited').length;
        item.open = n > 0 && result.checks.some((x) => !x.derived);
        make(
          'summary',
          item,
          '함수별 호환성 ' + result.checks.length + '건' + (n ? ' · 확인 필요 ' + n + '건' : ''),
        );
        for (const x of result.checks) {
          const sub = block(item, 'lkp-row');
          make('span', sub, x.label, 'lkp-chip ' + x.policy);
          make('b', sub, x.name);
          small(sub, environments[x.target]);
          small(item, x.reason);
        }
      }
      for (const line of [...result.warnings, ...result.excluded]) small(right, line, 'lkp-gap');
      const tools = block(right, 'lkp-row lkp-tools');
      const code = make('pre', right, result.text, 'lkp-code');
      code.hidden = true;
      const reveal = button(tools, '원문 보기', () => {
        code.hidden = !code.hidden;
        reveal.textContent = code.hidden ? '원문 보기' : '원문 닫기';
      });
      button(tools, 'Markdown 저장', () => saveDoc(result.text));
    }
    request.value = examples[0][1];
    request.oninput = target.onchange = topic.onchange = analyze;
    analyze();
    function initializeSearch() {
      const data = lookup();
      const table = block(pages[1], 'lkp-grid lkp-search');
      const find = block(table, 'lkp-box');
      const summary = small(heading(find, '1', '함수 찾기'), '');
      const query = make('input', find);
      query.type = 'search';
      query.placeholder = 'getChatMessages';
      query.setAttribute('aria-label', '색인 검색');
      const filter = menu(block(find, 'lkp-fields'), '비교 환경', { all: '전체 환경', ...environments });
      const options = block(find, 'lkp-options'),
        sheet = block(table, 'lkp-box');
      let selected = 'getChatMessages';
      function chooseName(name) {
        selected = name;
        for (const b of options.children)
          b.setAttribute('aria-pressed', String(b.textContent === selected));
        sheet.replaceChildren();
        make('div', sheet, selected, 'lkp-fn');
        small(sheet, '기본 인자 기준입니다. 세부 옵션은 자료 선택 화면에서 요청과 함께 확인하세요.');
        for (const t of Object.keys(environments)) {
          if (filter.value !== 'all' && filter.value !== t) continue;
          const x = inspectFunction(name, t);
          const grid = block(sheet, 'lkp-cell');
          const meta = block(grid);
          make('b', meta, environments[t]);
          make('span', meta, x.label, 'lkp-chip ' + x.policy);
          const content = block(grid);
          make('div', content, x.reason);
          x.sources.forEach((url, i) => {
            const a = make('a', content, '근거 ' + (i + 1) + ' ↗');
            a.href = url;
            a.rel = 'noopener noreferrer';
            a.target = '_blank';
            a.title = url;
          });
        }
      }
      function search() {
        options.replaceChildren();
        options.scrollTop = 0;
        const term = query.value.trim().toLowerCase();
        const found = [
          ...new Set(data.map((x) => x.name).filter((n) => n.toLowerCase().includes(term))),
        ].sort((a, b) => a.localeCompare(b, 'en'));
        summary.textContent = found.length + '개 이름';
        for (const name of found) button(options, name, () => chooseName(name));
        if (!found.length) {
          sheet.replaceChildren();
          small(sheet, '일치하는 함수 이름이 없습니다. 검색어를 줄여 보세요.');
          return;
        }
        chooseName(
          found.find((x) => x.toLowerCase() === term) || (found.includes(selected) ? selected : found[0]),
        );
        const picked = options.querySelector('[aria-pressed=true]');
        if (picked) options.scrollTop = picked.offsetTop - options.firstElementChild.offsetTop;
      }
      query.oninput = filter.onchange = search;
      search();
    }
    function settings() {
      pages[2].replaceChildren();
      const wrap = block(pages[2], 'lkp-grid');
      const box = block(wrap, 'lkp-box');
      heading(box, '1', '등불지기 설정');
      const info = block(wrap, 'lkp-box');
      heading(info, '2', '연동 상태');
      const note = block(info, 'lkp-note');
      const msg = small(box, '변경하면 이 기기의 모든 제작 대화에 적용됩니다.');
      msg.setAttribute('role', 'status');
      const switches = [];
      function setting(k, title, explain) {
        const line = block(box, 'lkp-setting');
        const content = block(line);
        make('b', content, title);
        small(content, explain);
        const b = button(line, '', async () => {
          switches.forEach((el) => (el.disabled = true));
          try {
            await update(k, !prefs[k]);
            b.setAttribute('aria-checked', String(prefs[k]));
            msg.textContent = '설정을 저장했습니다.';
            analyze();
            statusText();
            refreshInfo();
          } catch (e) {
            msg.textContent = e.message;
          } finally {
            switches.forEach((el) => (el.disabled = false));
          }
        });
        switches.push(b);
        b.setAttribute('role', 'switch');
        b.setAttribute('aria-label', title);
        b.setAttribute('aria-checked', String(prefs[k]));
      }
      setting(
        'auto',
        '자동 첨부',
        '전송할 때 선택한 자료를 Markdown 한 개로 붙입니다. 끄면 미리보기만 사용할 수 있습니다.',
      );
      setting(
        'remember',
        '대화별 기억',
        '마지막으로 자료를 보낸 작업을 이어갑니다. 끄면 기억 저장과 복원, 환경 고정을 일시 중지합니다.',
      );
      function refreshInfo() {
        const data = stats();
        note.textContent = data.active
          ? '등불지기 입력창 감지됨'
          : data.ready
            ? '등불지기 열기 대기 중'
            : '등불지기 열기 버튼을 찾지 못했습니다.';
        small(note, '저장된 작업 기록 ' + data.count + '건 · 도감 ' + DATA.version);
      }
      refreshInfo();
      small(
        info,
        '대화 원문은 도감이 따로 저장하지 않습니다. 최근 90일 이내의 기록을 최대 500건 참조합니다.',
      );
      small(
        info,
        '설정 화면의 기록 수는 전체 첨부 이력 기준입니다. 실제 전송은 등불지기에서 확인하세요.',
        'lkp-gap',
      );
      button(info, '상태 새로고침', refreshInfo, 'lkp-gap');
    }
    show(0);
  }
  const pid = api.page({ id: 'desk', label: '제작도감', icon: 'book', render });
  api.on('route', (page) => {
    if (page !== pid) current = null;
  });
  return () => {
    current?.remove();
    current = null;
  };
}


// Built after the selector and its data. Only the guide composer is observed for sending.
export async function activate(api) {
  const choose = createSelector(DATA);
  let matrix;
  const lookup = () => (matrix ||= compatibilityMatrix());
  const label = new Map(DATA.cards.map((c) => [c.id, c.title_ko]));
  const inputSelector = '.gd-panel .gd-comp .gd-box textarea';
  const read = () => document.querySelector(inputSelector);
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const chips = (box) => all(box, '.gd-file');
  const namesOf = (box) => chips(box).map((el) => el.title);
  const sent = (box) =>
    all(box.closest('.gd-panel'), '.gd-items .gd-u .gd-file')
      .map((el) => el.title)
      .reverse();
  const key = 'records-' + DATA.version + '-1',
    lifetime = 90 * 86400000;
  const validName = /^LK1-(dl|st|both)-[a-z]+-[a-f0-9]{24}\.md$/;
  const prune = (list) =>
    list
      .filter(
        (r) =>
          r && validName.test(r.name) && r.time > Date.now() - lifetime && r.time <= Date.now() + 60000,
      )
      .slice(0, 500);
  let records = [],
    storeError = '',
    writes = Promise.resolve();
  try {
    records = prune(await api.store.get(key, []));
  } catch {
    storeError = '기억 읽기 실패 · 이 창에서만 유지';
  }
  let settingsError = '';
  const prefKey = 'settings-v1',
    prefs = { auto: true, remember: true };
  try {
    const saved = await api.store.get(prefKey, {});
    for (const key of Object.keys(prefs)) if (typeof saved?.[key] === 'boolean') prefs[key] = saved[key];
  } catch {
    prefs.auto = prefs.remember = false;
    settingsError = '설정 읽기 실패 · 자동 첨부와 기억을 중단했습니다.';
  }
  // Bridge a reload before the host's asynchronous persistence finishes.
  // Only confirmed markers may be recovered, and only by matching their full filename.
  const mirror = 'lk-selector-zip:' + key;
  let recovered = false;
  try {
    const recent = prune(JSON.parse(sessionStorage.getItem(mirror) || '[]'));
    const lost = recent.filter((item) => !records.some((r) => r.name === item.name));
    if (lost.length) {
      records = prune([...lost, ...records].sort((a, b) => b.time - a.time));
      recovered = true;
    }
  } catch {
    /* session storage may be unavailable */
  }
  function save() {
    records = prune(records);
    try {
      sessionStorage.setItem(mirror, JSON.stringify(records.slice(0, 8)));
    } catch {
      /* optional */
    }
    if (storeError) return;
    const copy = records.slice();
    writes = writes
      .then(() => api.store.set(key, copy))
      .catch(() => {
        storeError = '기억 저장 실패 · 이 창에서만 유지';
        schedule();
      });
  }
  function last(box) {
    if (!prefs.remember) return null;
    const byName = new Map(records.map((r) => [r.name, r]));
    for (const name of sent(box)) {
      if (!validName.test(name)) continue;
      const r = byName.get(name);
      return r && r.time > Date.now() - lifetime ? r : null;
    }
    return null;
  }
  api.style(
    '.lk-ref{padding:3px 8px;border-radius:8px;border:1px solid var(--line,#8884);background:var(--surface2,#8881)}.lk-ref>summary{font-weight:600}.lk-ref>summary::marker{color:var(--accent-ink,currentColor)}.lk-ref .lk-note{margin:5px 0;color:color-mix(in srgb,currentColor 81%,var(--surface))}.lk-ref .lk-work{margin-bottom:5px;font-size:12px}',
  );
  const style = api.style(
    '.lk-ref .lk-row{border-top:1px solid #8884;padding:6px 0}.lk-ref .lk-row a{color:inherit;text-decoration:underline;padding:0 3px}' +
      '.lk-ref .lk-row em{font-style:normal;font-weight:bold;padding:2px 5px;border-radius:4px;background:#29967028}' +
      '.lk-ref .lk-row em.verify{background:#dc9e2338}.lk-ref .lk-row em.exclude{background:#e46c5836}' +
      '.lk-ref .lk-query{box-sizing:border-box;width:100%;background:transparent;color:inherit;padding:6px;border:1px solid #8888;border-radius:6px;font:inherit}' +
      '.lk-ref .lk-hint{font-size:11px;margin:4px 0;opacity:.88}' +
      '.lk-ref{font:inherit;font-size:12px;line-height:1.5;margin:0 0 5px;min-width:0;max-width:100%;overflow-wrap:anywhere}' +
      '.lk-ref summary{cursor:pointer;font-weight:600;padding:3px 1px;line-height:1.5}' +
      '.lk-ref[open]{max-height:min(31vh,260px);overflow:auto;padding:4px 6px;border:1px solid color-mix(in srgb,currentColor 24%,transparent);border-radius:10px}' +
      '.lk-ref .lk-controls{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:4px 0}' +
      '.lk-ref select,.lk-ref button{font:inherit;border:1px solid #8888;border-radius:6px;padding:3px 6px;cursor:pointer;background:transparent;color:inherit}' +
      '.lk-ref option{background:Canvas;color:CanvasText}.lk-ref label{display:inline-flex;align-items:center;gap:4px;cursor:pointer}' +
      '.lk-ref pre{margin:6px 0;white-space:pre-wrap;font:11px/1.5 monospace;overflow-wrap:anywhere}.lk-ref .lk-note{white-space:pre-line}',
  );
  style.id = 'lk-selector-style';
  let state = null,
    busy = null,
    ownClick = null,
    disposed = false,
    frame = 0,
    composing = false;
  const make = (tag, parent, text = '', cls = '') => {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = cls;
    parent.append(el);
    return el;
  };
  function renderChecks(box, checks) {
    box.replaceChildren();
    for (const x of checks) {
      const row = make('div', box, '', 'lk-row');
      make('em', row, x.label, x.policy);
      make('b', row, ' ' + x.name);
      make('div', row, environments[x.target] + ' · ' + x.provider, 'lk-hint');
      make('span', row, x.reason);
      x.sources.forEach((url, i) => {
        const a = make('a', row, '근거 ' + (i + 1));
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.title = url;
      });
    }
  }
  function inspector(parent) {
    const panel = make('details', parent, '', 'lk-search');
    make('summary', panel, '환경별 함수 찾기');
    const q = make('input', panel, '', 'lk-query');
    q.type = 'search';
    q.placeholder = '예: getChatMessages';
    q.setAttribute('aria-label', '함수 검색');
    q.autocomplete = 'off';
    const hints = make('div', panel, '', 'lk-hint');
    const result = make('div', panel);
    const update = () => {
      const term = q.value.trim().toLowerCase();
      result.replaceChildren();
      hints.replaceChildren();
      if (!term) {
        hints.textContent =
          '함수 이름을 입력하면 8개 환경의 기본 판정이 보입니다. 검색어는 첨부되지 않습니다.';
        return;
      }
      const found = lookup().filter((x) => x.name.toLowerCase().includes(term));
      if (!found.length) {
        hints.textContent = '색인에 없는 이름입니다. 지원 여부를 추정하지 마세요.';
        return;
      }
      const choices = [...new Set(found.map((r) => r.name))];
      const chosen = choices.find((n) => n.toLowerCase() === term) || choices[0];
      hints.append(choices.length + '개 이름 중 ' + chosen + ' · 기본 인자 기준');
      const picker = make('div', hints, '', 'lk-controls');
      for (const name of choices.slice(0, 7)) {
        const b = make('button', picker, name);
        b.type = 'button';
        b.onclick = () => {
          q.value = name;
          update();
        };
      }
      // A name can belong to Helper and to Prompt Template. Resolve the provider separately at each location.
      renderChecks(
        result,
        Object.keys(environments).map((t) => inspectFunction(chosen, t)),
      );
    };
    q.oninput = update;
    q.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') e.preventDefault();
    };
    update();
    return () => {
      q.value = '';
      panel.open = false;
      update();
    };
  }
  function mount(a) {
    if (state?.a === a && state.ui.isConnected) return state;
    state?.ui.remove();
    state = null;
    composing = false;
    if (!a) return null;
    const box = a.closest('.gd-comp'),
      ui = document.createElement('details');
    ui.className = 'lk-ref';
    const head = make('summary', ui, '도감 · 자동 선택');
    const launcher=make('button',ui,'제작도감 열기 ↗','lk-zip-guide');
    launcher.type='button';launcher.onclick=api.openCatalog;
    const work = make('div', ui, '', 'lk-work');
    const controls = make('div', ui, '', 'lk-controls');
    const menu = (title, values) => {
      const el = make('select', controls);
      el.setAttribute('aria-label', title);
      for (const [k, v] of Object.entries(values)) el.add(new Option(v, k));
      return el;
    };
    const platform = menu('대상 환경', {
      auto: '환경 자동',
      dl: 'DreamLand',
      st: 'SillyTavern',
      both: '두 환경 비교',
    });
    const topic = menu('제작 분야', {
      auto: '분야 자동',
      frame: '메시지 화면',
      inventory: '인벤토리',
      template: '조건부 문구',
      script: '스크립트',
      extension: '독립 확장',
      helper: 'Helper',
      mvu: 'MVU',
      guide: '등불지기 연결',
    });
    const check = (title) => {
      const row = make('label', controls),
        el = make('input', row);
      el.type = 'checkbox';
      row.append(title);
      return el;
    };
    const omit = check('이번만 제외'),
      reset = check('이전 기억 무시');
    const pin = menu('환경 고정', { keep: '고정 유지', set: '이 대상 고정', clear: '고정 해제' });
    const review = make('details', ui, '', 'lk-review');
    const reviewHead = make('summary', review);
    const findings = make('div', review);
    const clearSearch = inspector(ui);
    const note = make('div', ui, '', 'lk-note'),
      detail = make('details', ui);
    make('summary', detail, '보낼 자료 원문');
    const download = make('button', detail, 'Markdown 저장');
    download.type = 'button';
    const pre = make('pre', detail);
    download.onclick = () => {
      if (!pre.textContent) return;
      const url = URL.createObjectURL(new Blob([pre.textContent], { type: 'text/markdown;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Lampkeeper-reference.md';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    };
    box.prepend(ui);
    const st = {
      a,
      box,
      ui,
      head,
      platform,
      topic,
      pin,
      omit,
      reset,
      work,
      review,
      reviewHead,
      findings,
      clearSearch,
      note,
      pre,
      detail,
      message: '',
      lastValue: a.value,
    };
    controls.onchange = () => {
      st.message = '';
      if (busy) busy.cancel = true;
      schedule();
    };
    return (state = st);
  }
  function resetControls(st) {
    st.platform.value = st.topic.value = 'auto';
    st.pin.value = 'keep';
    st.omit.checked = st.reset.checked = st.ui.open = st.detail.open = false;
    st.message = '';
    st.review.open = false;
    st.clearSearch();
  }
  function nativeTarget(st) {
    if (!/^\/(?:확장|extension|ext|plugin|插件|扩展)(?:\s|$)/i.test(st.a.value.trim())) return 'auto';
    const radios = all(st.box, '.gd-opts [role=radio]');
    return radios.length === 3
      ? ['auto', 'dl', 'st'][radios.findIndex((b) => b.getAttribute('aria-checked') === 'true')] ||
          'unknown'
      : 'unknown';
  }
  function plan(st) {
    const previous = st.reset.checked || !prefs.remember ? null : last(st.box),
      native = nativeTarget(st);
    const pin = st.pin.value === 'clear' ? null : previous?.pin;
    const requested = st.platform.value;
    const target = native !== 'auto' ? native : requested;
    const file = namesOf(st.box).some(
      (n) =>
        validName.test(n) || n === 'Lampkeeper-reference.md' || /^\d{2}-(?:DL|ST|Guide)-.*\.md$/i.test(n),
    );
    const conflict =
      native === 'unknown' || (native !== 'auto' && requested !== 'auto' && native !== requested);
    const r = choose(st.a.value, {
      previous: previous?.memory,
      disabled: st.omit.checked || file || conflict,
      platform: target,
      pin,
      override: requested !== 'auto',
      topic: st.topic.value,
    });
    if (!prefs.auto) r.title = '자동 첨부 꺼짐 · ' + (r.text ? '미리보기' : '설정에서 변경');
    else if (conflict && !st.omit.checked) r.title = '/확장 대상 확인 필요 · 도감 생략';
    else if (file) r.title = '기존 도감 파일 유지';
    else if (!st.a.value.trim() && !st.omit.checked)
      r.title = '자동 선택' + (pin ? ' · ' + caption[pin] + ' 고정' : '');
    if (st.pin.value === 'set' && r.text) r.pin = r.platform;
    else r.pin = pin || null;
    return r;
  }
  function refresh() {
    frame = 0;
    if (disposed) return;
    const st = mount(read());
    if (!st) return;
    if (st.lastValue && !st.a.value && !busy) resetControls(st);
    st.lastValue = st.a.value;
    const r = plan(st),
      full = prefs.auto && namesOf(st.box).length >= 6 && r.text;
    const set = (el, v) => {
      if (el.textContent !== v) el.textContent = v;
    };
    const saved = last(st.box)?.memory;
    const topicText = saved?.topics
      ?.map?.((k) => names[k])
      .filter(Boolean)
      .join(' + ');
    set(
      st.work,
      !prefs.remember
        ? '대화별 기억 꺼짐'
        : topicText
          ? '이 대화의 최근 작업 · ' + caption[saved.platform] + ' · ' + topicText
          : '아직 이 대화에 저장된 작업이 없습니다.',
    );
    st.pin.disabled = st.reset.disabled = !prefs.remember;
    st.omit.disabled = !prefs.auto;
    set(
      st.head,
      '도감 · ' +
        (st.message ||
          (full
            ? '첨부 6개 · 한 칸 비우거나 이번만 제외'
            : r.title +
              (r.checks.some((x) => x.policy === 'exclude') ? ' · 제한 확인' : '') +
              (r.text ? ' · ' + r.characters.toLocaleString('ko-KR') + '자' : ''))),
    );
    set(
      st.note,
      [
        storeError,
        settingsError,
        ...r.reasons,
        ...r.warnings,
        ...r.excluded,
        r.cards.map((id) => label.get(id)).join(' · '),
        r.examples.join(' · '),
        r.pin ? '고정 대상 · ' + caption[r.pin] : '',
        prefs.remember && prefs.auto
          ? '고정과 기억은 도감 파일이 전송된 뒤 반영됩니다.'
          : '제작도감 → 설정에서 자동 첨부와 기억을 관리합니다.',
      ]
        .filter(Boolean)
        .join('\n'),
    );
    const digest = JSON.stringify(r.checks);
    if (st.digest !== digest) {
      st.digest = digest;
      st.review.hidden = !r.checks.length;
      const excluded = r.checks.filter((x) => x.policy === 'exclude').length;
      const pending = r.checks.filter((x) => x.policy === 'verify').length;
      set(
        st.reviewHead,
        (r.checks[0]?.derived ? '자료의 주요 함수 ' : '함수별 호환성 ') +
          r.checks.length +
          '건 · 제외 ' +
          excluded +
          ' · 조건부 ' +
          pending,
      );
      renderChecks(st.findings, r.checks);
    }
    if (st.detail.hidden !== !r.text) st.detail.hidden = !r.text;
    set(st.pre, r.text);
  }
  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(refresh);
  }
  const observer = new MutationObserver((events) => {
    if (
      events.some(
        (e) =>
          !state?.ui.contains(e.target) &&
          (e.target.closest?.('.gd-panel') ||
            (state && !state.a.isConnected) ||
            (!state &&
              [...e.addedNodes].some(
                (n) => n.nodeType === 1 && (n.matches(inputSelector) || n.querySelector(inputSelector)),
              ))),
      )
    )
      schedule();
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-checked'],
  });
  if (recovered) save();
  api.on('guide', schedule);
  schedule();
  const refs = (box) =>
    JSON.stringify(all(box, '.fx-pill,.gd-opts [aria-checked=true]').map((el) => el.textContent));
  const delay = () => new Promise((ok) => setTimeout(ok, 16));
  const button = (box) => box.querySelector('.gd-send:not(.stop):enabled');
  const prior = (box) => all(box.closest('.gd-panel'), '.gd-items .gd-u').at(-1);
  async function sendWith(st, r) {
    const { box, a } = st,
      token = { cancel: false },
      value = a.value,
      files = namesOf(box),
      before = prior(box),
      ref = refs(box);
    busy = token;
    let name = '',
      clicked = false;
    try {
      const nonce = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) =>
        b.toString(16).padStart(2, '0'),
      ).join('');
      name = 'LK1-' + r.platform + '-' + r.topics[0] + '-' + nonce + '.md';
      const transfer = new DataTransfer();
      transfer.items.add(new File([r.text], name, { type: 'text/markdown' }));
      const started = Date.now();
      a.dispatchEvent(new DragEvent('drop', { dataTransfer: transfer, bubbles: true, cancelable: true }));
      while (Date.now() - started < 1800) {
        await delay();
        if (disposed || read() !== a) break;
        if (token.cancel || a.value !== value || composing || prior(box) !== before || refs(box) !== ref) {
          if (box.querySelector('.gd-reading')) {
            token.cancel = true;
            continue;
          }
          break;
        }
        const now = namesOf(box);
        if (JSON.stringify(now.filter((n) => n !== name)) !== JSON.stringify(files)) {
          if (box.querySelector('.gd-reading')) {
            token.cancel = true;
            continue;
          }
          break;
        }
        if (now.length !== files.length + 1 || now.at(-1) !== name || !button(box)) continue;
        ownClick = button(box);
        try {
          clicked = true;
          ownClick.click();
        } finally {
          ownClick = null;
        }
        // The first send can replace the composer. Confirm against the new message, by nonce.
        await new Promise((done) => {
          const finish = () => {
            obs.disconnect();
            clearTimeout(timer);
            done();
          };
          const check = () => {
            if (disposed) return finish();
            const shown = read()?.closest('.gd-comp');
            if (!shown || !sent(shown).includes(name)) return;
            if (prefs.remember) {
              records.unshift({ time: Date.now(), name, memory: r.memory, pin: r.pin });
              save();
            }
            resetControls(st);
            finish();
          };
          const obs = new MutationObserver(check),
            timer = setTimeout(finish, 1500);
          obs.observe(document.body, { childList: true, subtree: true });
          check();
        });
        break;
      }
    } catch {
      /* Failed attachment must never replay a request. */
    } finally {
      busy = null;
      if (name)
        chips(box)
          .find((x) => x.title === name)
          ?.querySelector('button.gd-fx')
          ?.click();
      if (!disposed && read() === a && a.value === value && !records.some((x) => x.name === name)) {
        st.message = clicked
          ? '전송 여부 확인 필요 · 자동 재시도 안 함'
          : '첨부 중단 · 다시 보내거나 이번만 제외';
        st.ui.open = true;
      }
      schedule();
    }
  }
  function onEvent(e) {
    if (disposed || e.defaultPrevented || !(e.target instanceof Element)) return;
    const key = e.type === 'keydown';
    if (e.type === 'click') {
      const b = e.target.closest('.gd-comp .gd-send:not(.stop)');
      if (!b || b === ownClick) return;
    } else if (!e.target.matches(inputSelector)) return;
    const a = read();
    if (!a) return;
    const st = mount(a);
    if (!key && e.type !== 'click') {
      if (e.type === 'compositionstart') composing = true;
      if (e.type === 'compositionend') composing = false;
      if (busy && e.type !== 'compositionend') busy.cancel = true;
      st.message = '';
      schedule();
      return;
    }
    if (
      key &&
      (e.key !== 'Enter' ||
        e.shiftKey ||
        e.isComposing ||
        e.keyCode === 229 ||
        st.box.querySelector('.gd-pop') ||
        matchMedia('(max-width:820px)').matches)
    )
      return;
    const hold = () => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    if (busy || composing || e.repeat) {
      hold();
      return;
    }
    if (!button(st.box)) return;
    if (!st.a.value.trim()) return;
    const r = plan(st);
    if (!prefs.auto || !r.text) {
      // A bypass is one-shot, even if the next draft is typed before the next paint.
      queueMicrotask(() => {
        if (!st.a.value) {
          resetControls(st);
          schedule();
        }
      });
      return;
    }
    hold();
    if (chips(st.box).length >= 6) {
      st.ui.open = true;
      schedule();
      return;
    }
    void sendWith(st, r);
  }
  const opener = () =>
    document.querySelector('#rail [data-gd="open"]') || document.querySelector('[data-gd="open"]');
  async function transfer(text = '', platform = 'auto', topic = 'auto') {
    api.beforeTransfer();
    if (disposed) return;
    if (!read()) {
      const entry = opener();
      if (!entry) throw Error('등불지기를 직접 열어 주세요.');
      entry.click();
      for (let i = 0; i < 120 && !read() && !disposed; i++) await delay();
    }
    const a = read();
    if (!a || disposed) throw Error('입력창을 찾지 못했습니다. 등불지기를 직접 열어 주세요.');
    const st = mount(a);
    if (!text) {
      a.focus();
      return;
    }
    // Wait for the host to restore its own draft before checking for a conflict.
    await delay();
    await delay();
    if (
      disposed ||
      read() !== a ||
      busy ||
      composing ||
      a.value ||
      chips(st.box).length ||
      st.box.querySelector('.fx-pill,.gd-reading,.gd-send.stop')
    ) {
      throw Error('입력 중인 내용 또는 진행 중인 작업이 있어 초안을 옮기지 않았습니다.');
    }
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
    if (!setter) throw Error('이 환경에서 초안을 옮길 수 없습니다.');
    setter.call(a, text);
    a.dispatchEvent(new Event('input', { bubbles: true }));
    st.platform.value = platform;
    st.topic.value = topic;
    a.focus();
    a.setSelectionRange(text.length, text.length);
    schedule();
  }
  async function update(key, value) {
    if (!Object.hasOwn(prefs, key) || typeof value !== 'boolean' || disposed) return;
    if (busy) throw Error('전송이 끝난 뒤 다시 시도하세요.');
    const next = { ...prefs, [key]: value };
    try {
      await api.store.set(prefKey, next);
    } catch {
      throw Error('설정을 저장하지 못했습니다. 다시 시도하세요.');
    }
    Object.assign(prefs, next);
    settingsError = '';
    if (state && key === 'remember') {
      state.reset.checked = false;
      state.pin.value = 'keep';
    }
    if (state && key === 'auto') state.omit.checked = false;
    schedule();
  }
  let releasePage;
  try {
    if (typeof api.page === 'function')
      releasePage = registerCatalogPage(api, {
        choose,
        lookup,
        make,
        prefs,
        transfer,
        update,
        isLive: () => !disposed,
        stats: () => ({
          active: !!read(),
          ready: !!opener(),
          count: prune(records).length,
          error: settingsError || storeError,
        }),
      });
  } catch {
    api.toast(
      '별도 제작도감 화면을 등록하지 못했습니다. 등불지기 안의 도감은 계속 사용할 수 있습니다.',
      'warn',
    );
  }
  const events = ['keydown', 'click', 'input', 'compositionstart', 'compositionend'];
  for (const type of events) document.addEventListener(type, onEvent, true);
  return () => {
    disposed = true;
    releasePage?.();
    observer.disconnect();
    cancelAnimationFrame(frame);
    state?.ui.remove();
    for (const type of events) document.removeEventListener(type, onEvent, true);
  };
}

// DreamLand's ZIP loader imports an ES module and supplies the ST UI, not activate(api).
async function bootZip() {
  if (!document.getElementById('rail')) throw Error('DreamLand 등불지기 전용 확장입니다.');
  if (document.getElementById('lk-selector-style')) {
    throw Error('이미 제작도감이 실행 중입니다. 기존 JS 확장을 끄고 새로고침해 주세요.');
  }
  const prefix = 'dl:lk-selector:zip:';
  const add = (parent, tag, cls = '', text = '') => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    if (tag === 'button') el.type = 'button';
    parent.append(el);
    return el;
  };
  // The Android shell checks #modals for its Back action after closing a picker.
  const host = window.__dlPicker && document.getElementById('modals');
  const dialog = add(host || document.body, 'dialog', 'lk-zip-desk');
  dialog.setAttribute('aria-label', '제작도감');
  const top = add(dialog, 'div', 'lk-zip-top');
  add(top, 'strong', '', '등불지기  /  제작도감');
  const close = add(top, 'button', 'btn ghost lk-zip-close', '닫기  ×');
  close.setAttribute('aria-label', '닫기');
  const activeSheet = () => dialog.querySelector(':scope > .dl-pk:not(.out)');
  function dismissPicker() {
    const sheet = activeSheet();
    if (!sheet) return false;
    // Let the app clear its own open-picker state and run the closing animation.
    sheet.click();
    return true;
  }
  close.onclick = () => {
    if (!dismissPicker()) dialog.close();
  };
  dialog.addEventListener('cancel', (e) => {
    if (dismissPicker()) e.preventDefault();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) dismissPicker();
  });
  // Picker.kt appends the sheet to body during document capture. That puts it
  // behind the modal top layer, where even a higher z-index cannot receive taps.
  // Keep the app's original node, listeners and Back handling. Scope the move
  // to the select that triggered this event inside our open dialog.
  function showAppPicker(e) {
    if (!dialog.open || !e.defaultPrevented || !(e.target instanceof HTMLSelectElement)) return;
    if (e.type === 'keydown' && !['Enter', ' '].includes(e.key)) return;
    const sheet = document.querySelector('body > .dl-pk:not(.out)');
    if (!sheet || !sheet.querySelector('.dl-pk-box[role=listbox]')) return;
    dialog.append(sheet);
    const box = sheet.querySelector('.dl-pk-box');
    const selected = box.querySelector('[aria-selected=true]');
    if (selected) box.scrollTop = selected.offsetTop - (box.clientHeight - selected.offsetHeight) / 2;
  }
  dialog.addEventListener('click', showAppPicker, true);
  dialog.addEventListener('keydown', showAppPicker, true);
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (!dismissPicker()) dialog.close();
    }
  });
  const root = add(dialog, 'div', 'lk-zip-root');
  let render;
  function open() {
    if (!render) return;
    if (!root.firstElementChild) render(root);
    if (!dialog.open) {
      if (host) host.append(dialog);
      dialog.showModal();
    }
  }
  const api = {
    store: {
      async get(key, fallback) {
        const s = localStorage.getItem(prefix + key);
        return s == null ? fallback : JSON.parse(s);
      },
      async set(key, value) {
        localStorage.setItem(prefix + key, JSON.stringify(value));
      },
    },
    style(css) {
      return add(document.head, 'style', 'lk-zip-style', css);
    },
    toast(message) {
      const msg = add(dialog.open ? dialog : document.body, 'div', 'lk-zip-toast', message);
      msg.setAttribute('role', 'status');
      setTimeout(() => msg.remove(), 4200);
    },
    page(def) {
      render = def.render;
      return 'lk-zip-catalog';
    },
    on() {
      /* Composer updates are already observed by the selector. */
    },
    openCatalog: open,
    beforeTransfer() {
      if (dialog.open) dialog.close();
    },
  };
  api.style(`
  dialog.lk-zip-desk{padding:0;margin:auto;border:1px solid var(--line-1,#8884);border-radius:16px;background:var(--surface,#fff);color:var(--text,#18191d);width:min(1110px,96vw);height:min(1080px,94dvh);max-width:100vw;max-height:100dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 25px 100px #0003}
  .lk-zip-desk::backdrop{background:rgb(12 12 21 / .51)}
  .lk-zip-top{position:sticky;top:0;z-index:3;background:var(--surface,#fff);display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:14px;padding:10px 22px;border-bottom:1px solid #8884}
  .lk-zip-root .lkp{padding-top:16px}
  .lk-zip-desk > .dl-pk .dl-pk-box{position:relative;overscroll-behavior:contain;max-height:72dvh}
  .lk-zip-desk > .dl-pk .dl-pk-h{z-index:1}
  .lk-zip-desk > .dl-pk.out{pointer-events:none}
  .lk-zip-root .lkp-fields .field-label{display:block;font:inherit;color:inherit;margin:0}
  .lk-zip-toast{z-index:99999;position:fixed;bottom:12%;left:50%;transform:translateX(-50%);width:max-content;max-width:90vw;font-size:14px;line-height:1.5;padding:12px 18px;background:#201f25;color:#fff;border-radius:10px;pointer-events:none}
  .lk-zip-settings{padding:10px 4px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
  .lk-zip-settings span{font-size:13px}
  .lk-ref .lk-zip-guide{margin-bottom:7px}
  @media(max-width:640px){dialog.lk-zip-desk{border:0;border-radius:0;width:100vw;height:100dvh}.lk-zip-top{padding:calc(10px + env(safe-area-inset-top)) 14px 10px}}
  `);
  const stop = await activate(api);
  const settings = document.querySelector('#extensions_settings');
  let row;
  if (settings) {
    row = add(settings, 'div', 'lk-zip-settings');
    add(row, 'button', 'btn primary', '제작도감 열기').onclick = open;
    add(row, 'span', '', '자료 선택 · 함수 도감 · 등불지기 설정');
  }
  // Append a shortcut only to DreamLand's own More menus.
  const extend = (event) => {
    if (!(event.target instanceof Element)) return;
    const mobile = event.target.closest('#rail .rail-nav button.more');
    if (!mobile && !event.target.closest('#rail .rail-foot button:last-child')) return;
    requestAnimationFrame(() => {
      const menu = document.querySelector(mobile ? '#modals .more-grid' : 'body > .menu');
      if (!menu || menu.querySelector('.lk-zip-shortcut') || !dialog.isConnected) return;
      const btn = add(menu, 'button', (mobile ? '' : 'menu-item ') + 'lk-zip-shortcut');
      const icon = add(btn, 'span', '', '✦');
      icon.setAttribute('aria-hidden', 'true');
      add(btn, 'span', 'mi-t', '제작도감');
      menu.insertBefore(btn, menu.querySelector(mobile ? 'button' : '.menu-item'));
      btn.onclick = () => {
        (mobile
          ? menu.closest('.modal-wrap')?.querySelector('.modal-x')
          : menu.querySelector('.menu-x')
        )?.click();
        open();
      };
    });
  };
  document.addEventListener('click', extend, true);
  // If the native edition is enabled later, let it handle the guide alone.
  const conflict = new MutationObserver(() => {
    if (!document.querySelector('#lk-selector-style:not(.lk-zip-style)')) return;
    conflict.disconnect();
    stop();
    document.removeEventListener('click', extend, true);
    row?.remove();
    dialog.remove();
    document.querySelectorAll('.lk-zip-style,.lk-zip-shortcut').forEach((el) => el.remove());
  });
  conflict.observe(document.head, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['id'],
  });
}
await bootZip();

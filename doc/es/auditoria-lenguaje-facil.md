# Auditoría de lenguaje fácil

**Estado:** En curso. Revisión editorial manual por lotes; las señales automáticas solo sirven para priorizar.

## Alcance y método

La revisión cubre las entradas activas en español e inglés del runtime. Se comprueba cada ficha en contexto: definición, sinónimos y ejemplo. Se aplican [los criterios de lectura fácil en español](spec.md#31-lectura-fácil) y [los criterios en inglés](../en/spec.md#design-principle-easy-read-language).

El runtime actual `sinonimia-v6567` contiene las prioridades 168–350 y 11.998 fichas activas en español y 13.968 en inglés. El ledger registra 1934 revisiones ES y 400 EN; quedan 1239 candidatas ES y 2446 EN pendientes. Siguiente cursor: ES «Salvaguardia», «Seguimiento médico», «Sindicación», «Síndrome del intestino irritable»; EN “shore”, “simulator”, “siren”, “space”.

## Correcciones de prioridad 168–269

Estas prioridades del ledger atienden definiciones con etiquetas metalingüísticas o explicaciones poco directas. Se revisan definición, sinónimos y ejemplo. No se excluyeron entradas completas; cualquier acepción o ruta retirada se explica en la fila correspondiente y en el ledger.

| Prioridad | IDs ES | Cambios principales |
|---|---|---|
| 168 | `ablandahigos`, `cona`, `desmanotado`, `despepitar-2`, `despepitar-3`, `despepitar-4` | Se explica cada sentido directamente y se conserva el registro solo con frases sencillas. Se ajustan los sinónimos y ejemplos. Fuentes: [ablandahígos](https://dle.rae.es/ablandah%C3%ADgos), [coña](https://dle.rae.es/co%C3%B1a), [desmanotado](https://dle.rae.es/desmanotado), [despepitar](https://dle.rae.es/despepitar). |
| 169 | `round2355-enhebrar-figurative`, `round2377-enrollar-persuade`, `round2377-enrollar-delight`, `round2377-enrollar-absorb`, `round2377-enrollar-social`, `round2377-enrollar-romance` | Se reemplazan etiquetas de uso por explicaciones directas, se quitan sinónimos poco claros o circulares y se alinean los ejemplos. Fuente: [enhebrar](https://dle.rae.es/enhebrar), [enrollar](https://dle.rae.es/enrollar). |
| 170 | `round2419-enzurronar-enclose` | Se sustituye «en uso coloquial» por una explicación directa de incluir o encerrar algo en otra cosa; se ajustan el sinónimo y el ejemplo también en la capa editorial inglesa que los sobrescribía. Fuente: [enzurronar](https://dle.rae.es/enzurronar). |
| 171 | `rehuir`, `renuente`, `revestir`, `secularizar`, `sobrevenir`, `tramar`, `viscosa`, `reporte`, `retar`, `tenacidad`, `represar`, `remoquete` | Se revisan definición, sinónimos y ejemplos. Se cambian tecnicismos y sinónimos difíciles por explicaciones claras cuando procede. No se añaden exclusiones. Fuentes: DLE ([rehuir](https://dle.rae.es/rehuir), [renuente](https://dle.rae.es/renuente), [revestir](https://dle.rae.es/revestir), [secularizar](https://dle.rae.es/secularizar), [sobrevenir](https://dle.rae.es/sobrevenir), [tramar](https://dle.rae.es/tramar), [reporte](https://dle.rae.es/reporte), [retar](https://dle.rae.es/retar), [tenacidad](https://dle.rae.es/tenacidad), [represar](https://dle.rae.es/represar), [remoquete](https://dle.rae.es/remoquete); Tesauro del Patrimonio Cultural para [viscosa](https://tesauros.cultura.gob.es/tesauros/materias/1005591). |
| 172 | `amortizable`, `antiarrugas`, `apalabrar`, `ultraprocesado` | Se retiran etiquetas metalingüísticas y se acortan las definiciones. Se comprueban sinónimos y ejemplos. «Acordar», «concertar» y «pactar» no se incluyen como sinónimos activos de `apalabrar` porque el filtro editorial los rechaza como rutas. No se añaden exclusiones. Fuentes: [amortizable](https://dle.rae.es/amortizable), [antiarrugas](https://dle.rae.es/antiarrugas), [apalabrar](https://dle.rae.es/apalabrar), [ultraprocesado](https://dle.rae.es/ultraprocesado). |
| 173 | `bajio`, `cerner`, `atenazar`, `descarriar`, `aparatoso`, `aliar`, `caldear`, `chascar`, `desarticular`, `cundir`, `descolorido`, `desmerecer` | Se simplifican definiciones con etiquetas metalingüísticas o frases largas; se corrigen sinónimos difíciles o incompatibles con el ejemplo. Las rutas rechazadas `bajo`, `pantano`, `barra` y `sazonar` no se presentan como sinónimos activos. No se añaden exclusiones. Fuentes: DLE ([bajío](https://dle.rae.es/baj%C3%ADo), [cerner](https://dle.rae.es/cerner), [atenazar](https://dle.rae.es/atenazar), [descarriar](https://dle.rae.es/descarriar), [aparatoso](https://dle.rae.es/aparatoso), [aliar](https://dle.rae.es/aliar), [caldear](https://dle.rae.es/caldear), [chascar](https://dle.rae.es/chascar), [desarticular](https://dle.rae.es/desarticular), [cundir](https://dle.rae.es/cundir), [descolorido](https://dle.rae.es/descolorido), [desmerecer](https://dle.rae.es/desmerecer)). |
| 174 | `bullir`, `cavernoso`, `dantesco`, `desbocar`, `descarnado`, `atravesado`, `cementero`, `descoyuntar`, `sintomatico`, `amontillado`, `catapultar`, `ceremonioso` | Se acortan las definiciones y se alinean los ejemplos con una acepción concreta. Las rutas `impulsar` y `molestar` no se muestran porque el filtro editorial las rechaza. Para `amontillado`, se conserva el sentido de vino de Jerez y la crianza indicada por el Consejo Regulador; el DLE actual presenta otra definición. No se añaden exclusiones. Fuentes: DLE ([bullir](https://dle.rae.es/bullir), [cavernoso](https://dle.rae.es/cavernoso), [dantesco](https://dle.rae.es/dantesco), [desbocar](https://dle.rae.es/desbocar), [descarnado](https://dle.rae.es/descarnado), [atravesado](https://dle.rae.es/atravesado), [cementero](https://dle.rae.es/cementero), [descoyuntar](https://dle.rae.es/descoyuntar), [sintomático](https://dle.rae.es/sintom%C3%A1tico), [amontillado](https://dle.rae.es/amontillado), [catapultar](https://dle.rae.es/catapultar), [ceremonioso](https://dle.rae.es/ceremonioso)); [Consejo Regulador de Jerez](https://www.sherry.wine/es/vinos-de-jerez/generosos/amontillado). |
| 175 | `cursar`, `amanerado`, `autoguiado`, `categorico`, `desdecir`, `solidario`, `tardear`, `apreciable`, `beligerante`, `deshuesado`, `empanado`, `alternado` | Se acortan las definiciones y se ponen en lenguaje directo; se revisan ejemplos y sinónimos. Los filtros rechazan como rutas `recorrer`, `repetitivo` y `rectificar`. `Rebuscado` sigue como ruta fusionada de `amanerado`; no se añaden exclusiones. Fuentes DLE: [cursar](https://dle.rae.es/cursar), [amanerado](https://dle.rae.es/amanerado), [autoguiado](https://dle.rae.es/autoguiado), [categórico](https://dle.rae.es/categ%C3%B3rico), [desdecir](https://dle.rae.es/desdecir), [solidario](https://dle.rae.es/solidario), [tardear](https://dle.rae.es/tardear), [apreciable](https://dle.rae.es/apreciable), [beligerante](https://dle.rae.es/beligerante), [deshuesado](https://dle.rae.es/deshuesado), [empanado](https://dle.rae.es/empanado), [alternado](https://dle.rae.es/alternado). |
| 176 | `armonioso`, `deductivo`, `desazonado`, `melenudo`, `anhelante`, `apelmazado`, `apolitico`, `apoltronarse`, `autoinyectable`, `barredor`, `bifocal`, `binocular` | Se aclaran los sentidos con frases breves y se revisan sus ejemplos. Se ajusta el rebase de `melenudo`, que sobrescribía la definición tras la fusión de un alias. Las rutas rechazadas `armónico`, `musical` y `neutral` no se presentan como sinónimos activos. No se añaden exclusiones. Fuentes DLE: [armonioso](https://dle.rae.es/armonioso), [deductivo](https://dle.rae.es/deductivo), [desazonado](https://dle.rae.es/desazonado), [desazonar](https://dle.rae.es/desazonar), [desazón](https://dle.rae.es/desaz%C3%B3n), [melenudo](https://dle.rae.es/melenudo), [anhelante](https://dle.rae.es/anhelante), [apelmazado](https://dle.rae.es/apelmazado), [apolítico](https://dle.rae.es/apol%C3%ADtico), [apoltronarse](https://dle.rae.es/apoltronarse), [autoinyectable](https://dle.rae.es/autoinyectable), [barredor](https://dle.rae.es/barredor), [bifocal](https://dle.rae.es/bifocal), [binocular](https://dle.rae.es/binocular). |
| 177 | `canonico`, `cansino`, `cimentar`, `desatinado`, `descorrer`, `alisador`, `amortizable-accounting-sense`, `arremolinarse`, `bipedo`, `bravio`, `caballeresco`, `demoledor` | Se explican los sentidos con frases breves y se alinean sinónimos y ejemplos. Se corrigen el rebase de `amortizable-accounting-sense` y los overrides de `arremolinarse` y `bipedo`. No se añaden exclusiones. Fuentes DLE: [canónico](https://dle.rae.es/can%C3%B3nico), [cansino](https://dle.rae.es/cansino), [cimentar](https://dle.rae.es/cimentar), [desatinado](https://dle.rae.es/desatinado), [descorrer](https://dle.rae.es/descorrer), [alisador](https://dle.rae.es/alisador), [amortizable](https://dle.rae.es/amortizable), [arremolinar](https://dle.rae.es/arremolinar), [bípedo](https://dle.rae.es/b%C3%ADpedo), [bravío](https://dle.rae.es/brav%C3%ADo), [caballeresco](https://dle.rae.es/caballeresco), [demoledor](https://dle.rae.es/demoledor). |
| 178 | `desatento`, `dogmatica`, `dogmatico`, `round2608-exudar-intransitive`, `aluvial`, `analogico`, `antideflagrante`, `arisco`, `arrebozar`, `bullicioso`, `cabizbajo`, `cazurro` | Se aclaran los sentidos y se rehacen ejemplos que mezclaban acepciones. Se corrigen el rebase de `cabizbajo` y las capas de ejemplos y sinónimos de `exudar`. No se añaden exclusiones: `cabizcaído` sigue excluida como variante y `exuda` como ruta para este sentido. `intratable` y `bullanguero` siguen como alias fusionados de búsqueda; «sin tratamiento eficaz» se retira de `arisco`. Fuentes DLE: [desatento](https://dle.rae.es/desatento), [dogmático](https://dle.rae.es/dogm%C3%A1tico), [exudar](https://dle.rae.es/exudar), [aluvial](https://dle.rae.es/aluvial), [analógico](https://dle.rae.es/anal%C3%B3gico), [antideflagrante](https://dle.rae.es/antideflagrante), [arisco](https://dle.rae.es/arisco), [arrebozar](https://dle.rae.es/arrebozar), [bullicioso](https://dle.rae.es/bullicioso), [cabizbajo](https://dle.rae.es/cabizbajo) y [cazurro](https://dle.rae.es/cazurro). |
| 179 | `desanudar`, `ductil-figurative`, `exudar`, `round2670-figurativo-metaphorical`, `almibarar`, `anegadizo`, `antiviral`, `bramar`, `calarse`, `cantora`, `desembarazado`, `desencoger` | Se acortan las definiciones y se ajustan sinónimos y ejemplos. El filtro no mantiene `aclarar` ni `mugir` como rutas; los ejemplos usan sinónimos activos. Se retira del override de `cantora` el sentido chileno «orinal», que no forma parte de la ficha activa; el DLE registra ese uso regional. No se añaden exclusiones de entradas. La ruta `exuda` sigue excluida para este sentido por el motivo ya registrado. Fuentes DLE: [desanudar](https://dle.rae.es/desanudar), [dúctil](https://dle.rae.es/d%C3%BActil), [exudar](https://dle.rae.es/exudar), [figurativo](https://dle.rae.es/figurativo), [almibarar](https://dle.rae.es/almibarar), [anegadizo](https://dle.rae.es/anegadizo), [antiviral](https://dle.rae.es/antiviral), [bramar](https://dle.rae.es/bramar), [calar](https://dle.rae.es/calar), [cantor/cantora](https://dle.rae.es/cantor), [desembarazado](https://dle.rae.es/desembarazado) y [desencoger](https://dle.rae.es/desencoger). |
| 180 | `desenmohecer`, `desodorizante`, `ductil-moldeable`, `efectivo-empleo`, `encubridor`, `ergonomico`, `maleable`, `retorica-vacuous-adjective-1393`, `round2637-fariseismo-figurative`, `antialcoholico`, `antologico`, `apedrear` | Se explican directamente los sentidos con frases breves y se revisan sinónimos y ejemplos. Se mantiene la exclusión existente de `abstemio` como sinónimo de `antialcoholico`; no se añaden exclusiones de entradas. El sentido adjetivo de `retorica-vacuous-adjective-1393` no aparece con esa forma exacta en el DLE, por lo que se conserva su significado activo y se documenta la diferencia. Fuentes DLE: [desenmohecer](https://dle.rae.es/desenmohecer), [desodorizante](https://dle.rae.es/desodorizante), [dúctil](https://dle.rae.es/d%C3%BActil), [efectivo](https://dle.rae.es/efectivo), [encubridor](https://dle.rae.es/encubridor), [ergonómico](https://dle.rae.es/ergon%C3%B3mico), [maleable](https://dle.rae.es/maleable), [retórico](https://dle.rae.es/ret%C3%B3rico), [fariseísmo](https://dle.rae.es/farise%C3%ADsmo), [antialcohólico](https://dle.rae.es/antialcoh%C3%B3lico), [antológico](https://dle.rae.es/antol%C3%B3gico) y [apedrear](https://dle.rae.es/apedrear). |
| 181 | `automotor`, `beatifico`, `blanducho`, `brut`, `buceador`, `curativo`, `decorativo`, `derrapar`, `descarrilar`, `distante-2`, `emerito`, `resurtir` | Se explican directamente sus sentidos activos y se acortan las definiciones. Se conservan los sentidos de dos usos para `automotor`, `blanducho`, `decorativo`, `emérito` y `resurtir`. Se ajustan los ejemplos para que repitan la misma situación con una ruta válida. El filtro editorial descarta `sereno`, `buzo`, `submarinista` y `rebotar`; no se presentan como sinónimos activos. No se añaden exclusiones de entradas y se conservan las exclusiones de sinónimos ya documentadas para `automotor` y `curativo`. Fuentes DLE: [automotor](https://dle.rae.es/automotor), [beatífico](https://dle.rae.es/beat%C3%ADfico), [blanducho](https://dle.rae.es/blanducho), [brut](https://dle.rae.es/brut), [buceador](https://dle.rae.es/buceador), [curativo](https://dle.rae.es/curativo), [decorativo](https://dle.rae.es/decorativo), [derrapar](https://dle.rae.es/derrapar), [descarrilar](https://dle.rae.es/descarrilar), [distante](https://dle.rae.es/distante), [emérito](https://dle.rae.es/em%C3%A9rito) y [resurtir](https://dle.rae.es/resurtir). |
| 182 | `round3185-intratable-persona`, `antojarse`, `apoderar`, `astringente`, `atronado`, `avariento`, `azuzador`, `bascular`, `cachondo`, `catatonico`, `cultivable`, `decantador` | Se sustituyen etiquetas o explicaciones técnicas por frases directas. Se corrigen ejemplos metalingüísticos y rutas de sinónimos que no coincidían con el ejemplo. Se conserva `mezquino` como ruta añadida por la fusión activa de `avariento`. Para `cachondo` se mantiene solo el sentido sexual activo y se aclara que es vulgar. No se añaden exclusiones. Fuentes DLE: [intratable](https://dle.rae.es/intratable), [antojarse](https://dle.rae.es/antojarse), [apoderar](https://dle.rae.es/apoderar), [astringente](https://dle.rae.es/astringente), [astringir](https://dle.rae.es/astringir), [atronado](https://dle.rae.es/atronado), [avariento](https://dle.rae.es/avariento), [azuzador](https://dle.rae.es/azuzador), [azuzar](https://dle.rae.es/azuzar), [bascular](https://dle.rae.es/bascular), [cachondo](https://dle.rae.es/cachondo), [catatónico](https://dle.rae.es/catat%C3%B3nico), [cultivable](https://dle.rae.es/cultivable), [decantador](https://dle.rae.es/decantador) y [decantar](https://dle.rae.es/decantar); [Royal College of Psychiatrists sobre catatonia](https://www.rcpsych.ac.uk/patients-and-carers/mental-illnesses-and-mental-health-problems/catatonia). |
| 183 | `en-diferido`, `fondeado`, `round2478-escueto-conciso`, `round2733-francofono-community`, `alveolar`, `amarillear`, `arrebatador`, `asquear`, `aventurado`, `barroso`, `boquisucio`, `desnutrirse` | Se explican directamente los sentidos y se alinean sinónimos y ejemplos. Se corrige el override de `arrebatador`; `Embriagador` y `Desagradar` se conservan por sus fusiones activas. No se añaden exclusiones. Fuentes: [diferido](https://dle.rae.es/diferido), [fondear](https://dle.rae.es/fondear), [escueto](https://dle.rae.es/escueto), [francófono](https://dle.rae.es/franc%C3%B3fono), [alveolar](https://dle.rae.es/alveolar), [amarillear](https://dle.rae.es/amarillear), [arrebatador](https://dle.rae.es/arrebatador), [asquear](https://dle.rae.es/asquear), [aventurado](https://dle.rae.es/aventurado), [barroso](https://dle.rae.es/barroso), [boquisucio](https://dle.rae.es/boquisucio) y [desnutrirse](https://dle.rae.es/desnutrirse). |
| 184 | `ductil`, `encallar`, `encarnar-tomar-forma`, `oficioso-no-oficial`, `round2593-expansivo-communicative`, `round2637-fariseo-figurative`, `round3560-meridiano-clear`, `sancionador`, `agarrar-comida-pegarse`, `apocrifo`, `armatoste`, `atropellador` | Se sustituyen etiquetas metalingüísticas por explicaciones breves y se revisan sinónimos y ejemplos. Se sincronizan el rebase de `oficioso` y `agarrar`; se conservan los sentidos activos de `apocrifo`, `armatoste` y `atropellador`. No se añaden exclusiones. Fuentes: [dúctil](https://dle.rae.es/d%C3%BActil), [encallar](https://dle.rae.es/encallar), [encarnar](https://dle.rae.es/encarnar), [oficioso](https://dle.rae.es/oficioso), [expansivo](https://dle.rae.es/expansivo), [fariseo](https://dle.rae.es/fariseo), [meridiano](https://dle.rae.es/meridiano), [sancionador](https://dle.rae.es/sancionador), [agarrar](https://dle.rae.es/agarrar), [apócrifo](https://dle.rae.es/ap%C3%B3crifo), [armatoste](https://dle.rae.es/armatoste) y [atropellador](https://dle.rae.es/atropellador). |
| 185 | `avispado`, `bailable`, `balar`, `baqueteado`, `binocular`, `boscoso`, `calmoso`, `carero`, `carismatico`, `colado-secret-intruder`, `curtido`, `defenestrar` | Se explican directamente los sentidos y se alinean ejemplos con rutas que sobreviven a los filtros. Se conservan las marcas informales útiles; se omiten `lento` y `experimentado`, rechazadas globalmente, y se usan `calmo`/`perezoso` y `experto`. `curtido` se limita al sentido activo de persona. No se añaden exclusiones. Fuentes DLE: [avispado](https://dle.rae.es/avispado), [bailable](https://dle.rae.es/bailable), [balar](https://dle.rae.es/balar), [baquetear](https://dle.rae.es/baquetear), [binocular](https://dle.rae.es/binocular), [boscoso](https://dle.rae.es/boscoso), [calmoso](https://dle.rae.es/calmoso), [carero](https://dle.rae.es/carero), [carismático](https://dle.rae.es/carism%C3%A1tico), [colado](https://dle.rae.es/colado), [curtido](https://dle.rae.es/curtido) y [defenestrar](https://dle.rae.es/defenestrar). |
| 186 | `desafinar`, `desplomar-2`, `diabetico-2`, `divulgativo`, `empirico`, `enganador-thing-2342`, `granel`, `lluvioso`, `metamorfico`, `mirado`, `naturalizar-adaptarse`, `pelotillero` | Se explican directamente los sentidos y se revisan sinónimos y ejemplos. Se conservan los sentidos musical y coloquial de `desafinar`, y los sentidos empírico y filosófico de `empirico`. Se mantienen las marcas informales útiles; se omiten `desentonar` y `empirista`, rechazados por el filtro global. No se añaden exclusiones. Fuentes DLE: [desafinar](https://dle.rae.es/desafinar), [desplomar](https://dle.rae.es/desplomar), [diabético](https://dle.rae.es/diab%C3%A9tico), [divulgativo](https://dle.rae.es/divulgativo), [empírico](https://dle.rae.es/emp%C3%ADrico), [engañador](https://dle.rae.es/enga%C3%B1ador), [granel](https://dle.rae.es/granel), [lluvioso](https://dle.rae.es/lluvioso), [metamórfico](https://dle.rae.es/metam%C3%B3rfico), [mirado](https://dle.rae.es/mirado), [naturalizar](https://dle.rae.es/naturalizar) y [pelotillero](https://dle.rae.es/pelotillero). |
| 187 | `radial-4`, `recesivo`, `round2373-enraizar-figurative`, `round2634-faraonico-extravagant`, `solapado`, `terraqueo`, `transparentar-reveal-hidden-feeling`, `vehicular`, `amarizar`, `anticoncepcional`, `atrofiar`, `autopropulsado` | Se explica cada sentido activo y se revisan definiciones, sinónimos y ejemplos. Se conservan el sentido genético de `recesivo`, el figurado de `enraizar` y el uso de `amarizar` para aeronaves. Se corrigen rutas de ejemplo que no estaban activas. No se añaden exclusiones. Fuentes DLE: [radial](https://dle.rae.es/radial), [recesivo](https://dle.rae.es/recesivo), [enraizar](https://dle.rae.es/enraizar), [faraónico](https://dle.rae.es/fara%C3%B3nico), [solapado](https://dle.rae.es/solapado), [terráqueo](https://dle.rae.es/terr%C3%A1queo), [transparentar](https://dle.rae.es/transparentar), [vehicular](https://dle.rae.es/vehicular), [amarizar](https://dle.rae.es/amarizar), [anticoncepcional](https://dle.rae.es/anticoncepcional), [atrofiar](https://dle.rae.es/atrofiar) y [autopropulsado](https://dle.rae.es/autopropulsado). |
| 188 | `bebible`, `berenjenal`, `bonachon`, `canijo`, `castanear`, `colado`, `desandar`, `desembocar`, `despepitar-3`, `eflorescente`, `efluir`, `empanado` | Se explican los sentidos activos con frases directas y se conservan las marcas informales útiles. Se alinean ejemplos y rutas; se retira `chasquear` de `castanear` por no ser preciso. No se añaden exclusiones. Fuentes DLE: [bebible](https://dle.rae.es/bebible), [berenjenal](https://dle.rae.es/berenjenal), [bonachón](https://dle.rae.es/bonach%C3%B3n), [canijo](https://dle.rae.es/canijo), [castañear](https://dle.rae.es/casta%C3%B1ear), [colar](https://dle.rae.es/colar), [desandar](https://dle.rae.es/desandar), [desembocar](https://dle.rae.es/desembocar), [despepitar](https://dle.rae.es/despepitar), [eflorescente](https://dle.rae.es/eflorescente), [eflorecer](https://dle.rae.es/eflorecer), [efluir](https://dle.rae.es/efluir) y [empanado](https://dle.rae.es/empanado). |
| 189 | `enconado`, `erial`, `erupcionar`, `frivolo`, `insondable`, `karstico`, `malsonante`, `misivo`, `mistico-5`, `monocular`, `monocular-2`, `monosilabico-2` | Se sustituyen las fórmulas «dicho de» por explicaciones directas. Se revisan rutas y ejemplos; `ofensiva` no se añade a `malsonante` porque el filtro la rechaza. No se añaden exclusiones. Fuentes DLE: [enconado](https://dle.rae.es/enconado), [erial](https://dle.rae.es/erial), [erupcionar](https://dle.rae.es/erupcionar), [frívolo](https://dle.rae.es/fr%C3%ADvolo), [insondable](https://dle.rae.es/insondable), [kárstico](https://dle.rae.es/k%C3%A1rstico), [malsonante](https://dle.rae.es/malsonante), [misivo](https://dle.rae.es/misivo), [místico](https://dle.rae.es/m%C3%ADstico), [monocular](https://dle.rae.es/monocular) y [monosilábico](https://dle.rae.es/monosil%C3%A1bico). |
| 190 | `oral-phonetic`, `pandear`, `patinar-2`, `patricio`, `picaresco-2`, `puber`, `raido-2`, `raso-5`, `round3126-inferior-subordinate`, `round3135-ingrato-thing`, `sesenton`, `simplon` | Se explica cada sentido activo directamente y se alinean rutas y ejemplos. Se conservan las marcas informales útiles; no se añaden exclusiones. Fuentes DLE: [oral](https://dle.rae.es/oral), [pandear](https://dle.rae.es/pandear), [patinar](https://dle.rae.es/patinar), [patricio](https://dle.rae.es/patricio), [picaresco](https://dle.rae.es/picaresco), [púber](https://dle.rae.es/p%C3%BAber), [raído](https://dle.rae.es/ra%C3%ADdo), [raso](https://dle.rae.es/raso), [inferior](https://dle.rae.es/inferior), [ingrato](https://dle.rae.es/ingrato), [sesentón](https://dle.rae.es/sesent%C3%B3n) y [simplón](https://dle.rae.es/simpl%C3%B3n). |
| 191 | `socorrido-recurso-practico`, `subsidiario-legal`, `sufrido-material-que-disimula-manchas`, `telegrafico-very-concise-style`, `transparentar`, `transparentar-let-something-be-seen`, `unanime`, `vidrioso-1487-2`, `agachadita`, `agarrar-planta-echar-raices`, `antidemocrata`, `arable` | Se cambian etiquetas como «dicho de» por explicaciones directas. Se simplifican rutas y se alinean ejemplos. Se conserva el uso informal de `agachadita` y el sentido legal de `subsidiario`. No se añaden exclusiones. Fuentes DLE: [socorrido](https://dle.rae.es/socorrido), [subsidiario](https://dle.rae.es/subsidiario), [telegráfico](https://dle.rae.es/telegr%C3%A1fico), [transparentar](https://dle.rae.es/transparentar), [unánime](https://dle.rae.es/un%C3%A1nime), [vidrioso](https://dle.rae.es/vidrioso), [agachadita](https://dle.rae.es/agachadita), [agarrar](https://dle.rae.es/agarrar), [antidemócrata](https://dle.rae.es/antidem%C3%B3crata) y [arable](https://dle.rae.es/arable). |
| 192 | `aridez`, `arremeter`, `axiomatico`, `beligerante`, `bifocal`, `brunido`, `camisero-prenda-estilo-camisa`, `campanudo`, `capcioso`, `coqueto-2`, `deshuesado`, `diafano` | Se cambian etiquetas metalingüísticas por definiciones directas y se acortan las explicaciones. Se revisan los sentidos múltiples y se alinean sinónimos y ejemplos. El filtro editorial retira `reluciente` de `bruñido`; se conserva `pulido`. No se añaden exclusiones. Fuentes DLE: [aridez](https://dle.rae.es/aridez), [arremeter](https://dle.rae.es/arremeter), [axiomático](https://dle.rae.es/axiom%C3%A1tico), [beligerante](https://dle.rae.es/beligerante), [bifocal](https://dle.rae.es/bifocal), [bruñido](https://dle.rae.es/bru%C3%B1ido), [camisero](https://dle.rae.es/camisero), [campanudo](https://dle.rae.es/campanudo), [capcioso](https://dle.rae.es/capcioso), [coqueto](https://dle.rae.es/coqueto), [deshuesado](https://dle.rae.es/deshuesado) y [diáfano](https://dle.rae.es/di%C3%A1fano). |
| 193 | `diestro`, `encarnizado`, `estridente`, `evasor-impuestos`, `galopante`, `gratinado`, `lacrimogeno`, `mocoso-2`, `naufragar`, `naufragar-fracasar`, `navajero`, `operacional-military` | Se sustituyen etiquetas por definiciones directas y se corrigen rutas o ejemplos que no coincidían con el sinónimo activo. Se conserva la marca despectiva de `mocoso`; no se añaden exclusiones. Fuentes DLE: [diestro](https://dle.rae.es/diestro), [encarnizado](https://dle.rae.es/encarnizado), [estridente](https://dle.rae.es/estridente), [evasor](https://dle.rae.es/evasor), [galopante](https://dle.rae.es/galopante), [gratinado](https://dle.rae.es/gratinado), [lacrimógeno](https://dle.rae.es/lacrim%C3%B3geno), [mocoso](https://dle.rae.es/mocoso), [naufragar](https://dle.rae.es/naufragar), [navajero](https://dle.rae.es/navajero) y [operacional](https://dle.rae.es/operacional). |
| 194 | `palido-color`, `parpadeante-2`, `plebeyo-4`, `policiaco-2`, `postumo`, `psicosomatico-2`, `reverberar-sound-echo`, `round2377-enrollar-romance`, `round3132-infrascrito-located-below`, `round3210-isotermico-objeto`, `round3284-lacteo-food`, `round3354-ligero-food` | Se quitan fórmulas como «dicho de» y se explican directamente los sentidos activos. Se conservan las notas informales útiles y se alinean ejemplos con rutas aceptadas por el filtro. Se reemplaza `vulgar` por `ordinario` y `resonar` por `repetirse` porque el filtro rechaza las primeras rutas. No se añaden exclusiones. Fuentes DLE: [pálido](https://dle.rae.es/p%C3%A1lido), [parpadeante](https://dle.rae.es/parpadeante), [plebeyo](https://dle.rae.es/plebeyo), [policíaco](https://dle.rae.es/polic%C3%ADaco), [póstumo](https://dle.rae.es/p%C3%B3stumo), [psicosomático](https://dle.rae.es/psicosom%C3%A1tico), [reverberar](https://dle.rae.es/reverberar), [enrollar](https://dle.rae.es/enrollar), [infrascrito](https://dle.rae.es/infrascrito), [isotérmico](https://dle.rae.es/isot%C3%A9rmico), [lácteo](https://dle.rae.es/l%C3%A1cteo) y [ligero](https://dle.rae.es/ligero). |
| 195 | `round3501-mascar-cable`, `round3527-medianero-wall`, `round3547-mendicante-orden`, `sabio-3`, `semidesnatado`, `severo-grave-o-intenso`, `tajante-brusco-y-poco-delicado`, `unicameral`, `amaricado`, `apolitico`, `arrastrado-servil`, `autolesionarse` | Se eliminan etiquetas como «dicho de» y se explica directamente cada sentido. Se corrige la definición circular de `semidesnatado`, se conserva el carácter insultante de `amaricado` y se ajustan rutas y ejemplos a las opciones aceptadas por el filtro. No se añaden exclusiones. Fuentes DLE: [medianero](https://dle.rae.es/medianero), [mendicante](https://dle.rae.es/mendicante), [sabio](https://dle.rae.es/sabio), [semidesnatado](https://dle.rae.es/semidesnatado), [severo](https://dle.rae.es/severo), [tajante](https://dle.rae.es/tajante), [unicameral](https://dle.rae.es/unicameral), [amaricado](https://dle.rae.es/amaricado), [apolítico](https://dle.rae.es/apol%C3%ADtico), [arrastrado](https://dle.rae.es/arrastrado) y [autolesionarse](https://dle.rae.es/autolesionarse). El sentido técnico de `mascar` se conserva de la ficha y su ejemplo activos, porque el DLE consultado no recoge ese uso: [mascar](https://dle.rae.es/mascar). |
| 196 | `b15-embotarse-tool`, `batallador`, `chillon-loud-person-or-thing-1391`, `consanguineo-half-sibling`, `desaforado`, `desdibujarse`, `desmanotado`, `dichoso`, `electromecanico`, `empenado`, `enlatado`, `escabroso` | Se eliminan etiquetas como «dicho de» y se explican directamente los sentidos. Se conservan en dos frases los sentidos de `desaforado` y `desdibujarse`; se actualizan las fuentes y capas que restauraban definiciones distintas de `dichoso` y `enlatado`. Para `batallador`, `dispuesto a luchar` queda como ruta clara y `combativo` se mantiene por el merge canónico. No se añaden exclusiones. Fuentes DLE: [batallador](https://dle.rae.es/batallador), [chillón](https://dle.rae.es/chill%C3%B3n), [consanguíneo](https://dle.rae.es/consangu%C3%ADneo), [desaforado](https://dle.rae.es/desaforado), [desdibujar](https://dle.rae.es/desdibujar), [dichoso](https://dle.rae.es/dichoso), [electromecánico](https://dle.rae.es/electromec%C3%A1nico), [empeñado](https://dle.rae.es/empe%C3%B1ado), [enlatado](https://dle.rae.es/enlatado) y [escabroso](https://dle.rae.es/escabroso). Para `embotarse`, el DLE consultado no recoge el sentido técnico de la ficha; para `desmanotado`, no se encontró una entrada accesible. Se conserva el sentido activo con evidencia en sus fuentes y ejemplos. |
| 197 | `isosceles`, `metanol`, `monolingue`, `multifamiliar`, `paramilitar`, `peliagudo-2`, `rechoncho`, `regar-3`, `reinante`, `remansar-2`, `remilgado`, `remitir-7` | Se eliminan etiquetas como «dicho de» y se explican directamente los sentidos. Se conserva la nota informal de `peliagudo`; se aclaran los usos de ríos, corrientes y dolor. Se actualizan fuentes y capas editoriales que sobrescribían la definición de `metanol`, `multifamiliar` y otras fichas. No se añaden exclusiones. Fuentes: [metanol](https://dle.rae.es/metanol), [NIOSH sobre metanol](https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750029.html), [monolingüe](https://dle.rae.es/monoling%C3%BCe), [multifamiliar](https://dle.rae.es/multifamiliar), [paramilitar](https://dle.rae.es/paramilitar), [peliagudo](https://dle.rae.es/peliagudo), [rechoncho](https://dle.rae.es/rechoncho), [regar](https://dle.rae.es/regar), [reinante](https://dle.rae.es/reinante), [remansar](https://dle.rae.es/remansar), [remilgado](https://dle.rae.es/remilgado) y [remitir](https://dle.rae.es/remitir). |
| 198 | `rocoso`, `round2442-escabroso-figurative`, `satirico-1582-2`, `sobrentender`, `traspasar-cause-intense-pain`, `venial`, `virtuoso-1490-4`, `zafio-cosa-de-mal-gusto`, `azulon`, `carcamal`, `chillon-vivid-color-1391`, `despepitar-2` | Se sustituyen etiquetas como «dicho de» por definiciones directas; se simplifican rutas y ejemplos. En `azulón` se alinea la fuente con el sentido de color activo y se corrige su traducción. En `carcamal` se quita del override el sentido «anticuado», no respaldado por la fuente consultada; la entrada sigue activa. No se añaden exclusiones. Fuentes DLE: [rocoso](https://dle.rae.es/rocoso), [escabroso](https://dle.rae.es/escabroso), [satírico](https://dle.rae.es/sat%C3%ADrico), [sobrentender](https://dle.rae.es/sobrentender), [traspasar](https://dle.rae.es/traspasar), [venial](https://dle.rae.es/venial), [virtuoso](https://dle.rae.es/virtuoso), [zafio](https://dle.rae.es/zafio), [azulón](https://dle.rae.es/azul%C3%B3n), [carcamal](https://dle.rae.es/carcamal), [chillón](https://dle.rae.es/chill%C3%B3n), [despepitar](https://dle.rae.es/despepitar). |
| 199 | `diafano-3`, `frutal`, `jugoso`, `medianero`, `monarquico-2`, `narcotizar-2`, `patriarcal-2`, `registrar-9`, `regular-18`, `reverberar`, `round2393-entonar-colors-match`, `round3366-lioso-thing` | Se quitan fórmulas como «dicho de» y se definen directamente los sentidos activos. Se simplifican rutas y ejemplos. Se corrige el override de `frutal`; se conservan en `regular` la organización legal y los mandos profesionales, y en `patriarcal` la autoridad bajo apariencia de protección. No se añaden exclusiones. Fuentes DLE: [diáfano](https://dle.rae.es/di%C3%A1fano), [frutal](https://dle.rae.es/frutal), [jugoso](https://dle.rae.es/jugoso), [medianero](https://dle.rae.es/medianero), [monárquico](https://dle.rae.es/mon%C3%A1rquico), [narcotizar](https://dle.rae.es/narcotizar), [patriarcal](https://dle.rae.es/patriarcal), [registrar](https://dle.rae.es/registrar), [regular](https://dle.rae.es/regular), [reverberar](https://dle.rae.es/reverberar), [entonar](https://dle.rae.es/entonar) y [lioso](https://dle.rae.es/lioso). |
| 200 | `soberbio-excessive-or-very-strong-thing`, `temblar-1576-2`, `zafio`, `ameno`, `anorexico`, `arremolinar`, `culto-musica-clasica`, `emberrincharse`, `enconarse-herida`, `enjundioso`, `pelma-3`, `round2355-enhebrar-figurative` | Se explican directamente los sentidos activos y se alinean definiciones, rutas y ejemplos. Se conserva el registro informal donde ayuda a entender el uso. En «enconarse», se retira «infectarse», propio de otro uso regional; en «temblar», se descartan las rutas transitivas «agitar» y «sacudir» y se mantiene «sacudirse». No se excluyen entradas. Las dos rutas descartadas de «temblar» constan con motivo y evidencia en el registro de sinónimos. Fuentes DLE: [soberbio](https://dle.rae.es/soberbio), [temblar](https://dle.rae.es/temblar), [zafio](https://dle.rae.es/zafio), [ameno](https://dle.rae.es/ameno), [anoréxico](https://dle.rae.es/anor%C3%A9xico), [arremolinar](https://dle.rae.es/arremolinar), [culto](https://dle.rae.es/culto), [emberrincharse](https://dle.rae.es/emberrincharse), [enconar](https://dle.rae.es/enconar), [enjundioso](https://dle.rae.es/enjundioso), [pelma](https://dle.rae.es/pelma) y [enhebrar](https://dle.rae.es/enhebrar). |
| 201 | `round2373-enrarecer-scarce`, `round2377-enrollar-persuade`, `round2419-enzurronar-enclose`, `round3288-lagarta-cunning-person`, `virulento-1555-2`, `visceral-instintivo-e-intenso`, `meado`, `melenudo`, `nineria-trivialidad`, `plomizo`, `regalada-3`, `tinto` | Se sustituyen etiquetas y explicaciones indirectas por definiciones directas. Se conservan notas de uso informal cuando ayudan. Se alinean sinónimos y ejemplos. Se documentan las rutas «zorra» para `lagarta` e «instintivo» para `visceral` como descartadas por ambigüedad o por corresponder a otro sentido; no se excluyen entradas. Fuentes DLE: [enrarecer](https://dle.rae.es/enrarecer), [enrollar](https://dle.rae.es/enrollar), [enzurronar](https://dle.rae.es/enzurronar), [lagarta](https://dle.rae.es/lagarta), [virulento](https://dle.rae.es/virulento), [visceral](https://dle.rae.es/visceral), [meado](https://dle.rae.es/meado), [melenudo](https://dle.rae.es/melenudo), [niñería](https://dle.rae.es/niñería), [plomizo](https://dle.rae.es/plomizo), [regalado](https://dle.rae.es/regalado) y [tinto](https://dle.rae.es/tinto). |
| 203 | `vacio-legal`, `carta-poder`, `absorcion-empresarial`, `cadeneta`, `volatilidad`, `apostrofo`, `descorchar`, `gabinete`, `introvertido` | Se acortan las explicaciones sin superar dos frases ni doce palabras por frase. Se alinean rutas y ejemplos; `gabinete` conserva los usos de oficina, asesoría y gobierno. En `introvertido` se documenta la retirada de la ruta circular «de carácter introvertido»; no se excluye ninguna entrada. `cebar` y `candil` siguen pendientes por la cantidad de sentidos que habría que conservar. Fuentes: [cadeneta](https://dle.rae.es/cadeneta), [volatilidad](https://dle.rae.es/volatilidad), [apóstrofo](https://dle.rae.es/ap%C3%B3strofo), [descorchar](https://dle.rae.es/descorchar), [gabinete](https://dle.rae.es/gabinete), [introvertido](https://dle.rae.es/introvertido); BOE sobre [lagunas jurídicas](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2012-7500), [representación en trámites](https://boe.es/buscar/act.php?id=BOE-A-2015-10565) y [fusión por absorción](https://www.boe.es/buscar/act.php?id=BOE-A-2023-15135). |
| 204 | `mandato`, `titularidad`, `alimentista`, `alimento-fresco`, `arroba`, `asteroide`, `autismo`, `celosia`, `concesionario-coches` | Se acortan las definiciones, se añaden rutas sencillas y se alinean los ejemplos. Se conservan todos los sentidos activos. Se documentan ocho rutas de sinónimos confusas o difíciles; no se excluye ninguna entrada. `cebar` y `candil` siguen pendientes por la cantidad de sentidos. Fuentes: DLE ([mandato](https://dle.rae.es/mandato), [titularidad](https://dle.rae.es/titularidad), [alimentista](https://dle.rae.es/alimentista), [arroba](https://dle.rae.es/arroba), [asteroide](https://dle.rae.es/asteroide), [autismo](https://dle.rae.es/autismo), [celosía](https://dle.rae.es/celos%C3%ADa), [celotipia](https://dle.rae.es/celotipia), [concesionario](https://dle.rae.es/concesionario)); BOE, art. 142 del Código Civil: [alimentos](https://www.boe.es/eli/es/rd/1889/07/24/%281%29/con/20250103); OMS: [autismo](https://www.who.int/news-room/fact-sheets/detail/Autism-spectrum-disorders); NASA/JPL: [asteroides](https://www.jpl.nasa.gov/asteroid-watch/fast-facts/). |
| 205 | `contraindicacion`, `viruela`, `abordaje`, `apeadero`, `arquetipo`, `ayuda-a-domicilio`, `capirote`, `causante`, `cedilla`, `dependencia` | Se explican directamente los sentidos activos y se acortan las frases. Se revisan rutas y ejemplos; se retiran 11 rutas difíciles o confusas, sin excluir entradas. Fuentes: DLE ([contraindicación](https://dle.rae.es/contraindicaci%C3%B3n), [viruela](https://dle.rae.es/viruela), [abordaje](https://dle.rae.es/abordaje), [apeadero](https://dle.rae.es/apeadero), [arquetipo](https://dle.rae.es/arquetipo), [ayuda](https://dle.rae.es/ayuda), [capirote](https://dle.rae.es/capirote), [causante](https://dle.rae.es/causante), [cedilla](https://dle.rae.es/cedilla), [dependencia](https://dle.rae.es/dependencia)); MedlinePlus: [contraindicaciones](https://www.medlineplus.gov/ency/article/002314.htm); OMS: [viruela](https://www.who.int/emergencies/situations/smallpox); IMSERSO: [ayuda a domicilio](https://sipaceapat.imserso.es/documents/d/global/20260627_anexoii_cmc_servicios_prestaciones#page=27). |
| 206 | `desfalco`, `requerimiento-de-pago`, `anden`, `apatridia`, `autenticacion`, `autista`, `burocrata`, `caucion` | Se acortan las definiciones y se aclaran los ejemplos. Se conservan las acepciones activas. Se retiran cuatro rutas de sinónimos confusas o rechazadas por el filtro; no se excluyen entradas. Fuentes: DLE ([desfalco](https://dle.rae.es/desfalco), [andén](https://dle.rae.es/and%C3%A9n), [apatridia](https://dle.rae.es/apatridia), [autenticación](https://dle.rae.es/autenticaci%C3%B3n), [autista](https://dle.rae.es/autista), [burócrata](https://dle.rae.es/bur%C3%B3crata), [caución](https://dle.rae.es/cauci%C3%B3n)); DPEJ: [requerimiento de pago](https://dpej.rae.es/lema/requerimiento-de-pago/boe); ACNUR: [definición de persona apátrida](https://www.unhcr.org/what-we-do/protect-human-rights/ending-statelessness/un-conventions-statelessness); OMS: [autismo](https://www.who.int/news-room/questions-and-answers/item/autism-spectrum-disorders-%28asd%29). |
| 207 | `chapotear`, `cookie` | Se explica el movimiento actual del agua o el barro y se retira de `chapotear` el uso desusado de humedecer con un paño. Se simplifica `cookie` y se corrigen las capas base y editorial. Se retiran cuatro rutas confusas o rechazadas por el filtro; ambas entradas siguen activas. Fuentes DLE: [chapotear](https://dle.rae.es/chapotear), [cookie](https://dle.rae.es/cookie). |
| 208 | `abstencionismo`, `albaran`, `almidonar`, `andamio`, `antiguedad` | Se explica cada sentido con frases cortas y palabras conocidas; se revisan sinónimos y ejemplos. Se documentan siete rutas retiradas; no se añaden exclusiones. `A esparragar` no está activa y conserva su exclusión editorial: el DLE registra «anda a esparragar» y «vete a esparragar» como locuciones completas. Fuentes DLE: [abstencionismo](https://dle.rae.es/abstencionismo), [albarán](https://dle.rae.es/albar%C3%A1n), [almidonar](https://dle.rae.es/almidonar), [andamio](https://dle.rae.es/andamio), [antigüedad](https://dle.rae.es/antig%C3%BCedad), [esparragar](https://dle.rae.es/esparragar). |
| 209 | `competencia` | Se explican sus sentidos activos de capacidad, poder legal y rivalidad en dos frases cortas. Se alinea el ejemplo con el uso legal y se documentan cuatro rutas largas o confusas; no se excluyen sentidos ni entradas. Fuente DLE: [competencia](https://dle.rae.es/competencia). |
| 210 | `candil`, `candelero` | Se explica el uso común de la lámpara y del soporte para velas; se conserva también la locución «estar/poner en candelero». Se retiran sentidos secundarios de `candil` (cuernos, prendas, plantas, pez y locuciones específicas) y de `candelero` (pesca, venta de velas y piezas navales o militares), por ser usos especializados, regionales o menos útiles para entender el uso común. Se documentan dos rutas; no se excluyen entradas. Fuentes DLE: [candil](https://dle.rae.es/candil), [candelero](https://dle.rae.es/candelero). |
| 211 | `cebar` | Se explica el uso de alimentar animales, fuegos, aparatos y pasiones, y el pronominal de insistir con fuerza o atacar con rabia. Se retiran el uso regional de preparar mate, el uso desusado de imantar una brújula, el uso técnico de cargar explosivos y el uso especializado de adherirse una pieza. Se documentan dos rutas; la entrada sigue activa. Fuente DLE: [cebar](https://dle.rae.es/cebar). |
| 212 | `cromosoma`, `curador`, `deconstruir`, `defensor-derechos` | Se aclaran en lenguaje directo la información de los genes, el apoyo legal y las colecciones, el análisis de ideas y la protección de derechos. Se alinean ejemplos y rutas; se retiran ocho sinónimos técnicos, redundantes o circulares. No se excluyen sentidos ni entradas. Fuentes DLE: [cromosoma](https://dle.rae.es/cromosoma), [curador](https://dle.rae.es/curador), [deconstruir](https://dle.rae.es/deconstruir), [defensor](https://dle.rae.es/defensor). |
| 213 | `derecho`, `desconocer`, `escolarizacion`, `retroactividad` | Se explican en frases cortas los sentidos activos de `derecho`, `desconocer` y `escolarización`, y cuándo una norma puede aplicarse a hechos anteriores. Se revisan ejemplos y rutas; se retiran ocho sinónimos técnicos o poco claros. No se excluyen sentidos ni entradas. Fuentes DLE: [derecho](https://dle.rae.es/derecho), [desconocer](https://dle.rae.es/desconocer), [escolarización](https://dle.rae.es/escolarización), [retroactividad](https://dle.rae.es/retroactividad). |
| 214 | `reunificacion-de-deudas`, `sumario`, `urticaria`, `usurpacion` | Se aclaran en lenguaje directo la unión de deudas, los dos sentidos de `sumario`, las ronchas de la urticaria y la ocupación sin permiso. Se revisan ejemplos y rutas; se retiran nueve rutas técnicas, confusas o poco naturales. No se excluyen sentidos ni entradas. Fuentes: Banco de España [reunificación de deudas](https://clientebancario.bde.es/pcb/es/blog/reunificacion-de-deudas-simplificar-.html), DLE [sumario](https://dle.rae.es/sumario) y [usurpación](https://dle.rae.es/usurpaci%C3%B3n), MedlinePlus [urticaria](https://medlineplus.gov/spanish/hives.html).
| 215 | `vado`, `amparar`, `analisis`, `ansiolitico` | Se conservan los sentidos activos de paso del río y acceso al garaje, protección y apoyo legal, estudio y prueba médica. Se acortan las definiciones y se aclara el ejemplo de `ansiolítico`, sin recomendar su uso para dormir. Se retiran ocho rutas difíciles, repetidas o confusas. No se excluyen sentidos ni entradas. Fuentes DLE: [vado](https://dle.rae.es/vado), [amparar](https://dle.rae.es/amparar), [análisis](https://dle.rae.es/análisis), [ansiolítico](https://dle.rae.es/ansiol%C3%ADtico); MedlinePlus: [buspirona](https://medlineplus.gov/spanish/druginfo/meds/a688005-es.html).
| 216 | `anticoncepcion`, `anulabilidad`, `arguir`, `audiovisual` | Se explica la anticoncepción como un conjunto de formas para evitar un embarazo; se aclaran la posibilidad legal de anular un acto, los sentidos activos de `argüir` y la combinación de sonidos e imágenes. Se alinean ejemplos y sinónimos; se retiran nueve rutas técnicas, confusas o metalingüísticas. No se excluyen sentidos ni entradas. Fuentes: MedlinePlus [anticoncepción](https://medlineplus.gov/spanish/birthcontrol.html), DLE [anulabilidad](https://dle.rae.es/anulabilidad), Código Civil español [BOE](https://www.boe.es/eli/es/rd/1889/07/24/%281%29/con/20250103), DLE [argüir](https://dle.rae.es/arg%C3%BCir) y [audiovisual](https://dle.rae.es/audiovisual).
| 217 | `consentimiento-digital`, `desabastecer`, `desbastar`, `suministro-contrato` | Se explica el permiso digital, dejar sin productos, quitar lo áspero de una pieza y hacer entregas regulares. Se conservan los sentidos activos y se alinean ejemplos y sinónimos; se retiran nueve rutas técnicas o confusas. No se excluyen sentidos ni entradas. Fuentes: Agencia Española de Protección de Datos [consentimiento para usar datos](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/5-bases-legitimadoras-del-tratamiento/FAQ-0211-segun-el-rgpd-como-debe-solicitarse-el-consentimiento-de-los-interesados-para-tratar-sus-datos-personales), DLE [desabastecer](https://dle.rae.es/desabastecer), [desbastar](https://dle.rae.es/desbastar) y [suministro](https://dle.rae.es/suministro).
| 202 | `ablandahigos`, `besucon`, `despepitar-4`, `malasangre`, `pocilga-2`, `pocima-3`, `round2377-enrollar-absorb`, `round2377-enrollar-delight`, `round2377-enrollar-social`, `round2762-fundir-spend`, `aceptar-herencia` | Se hacen directas las explicaciones, se acortan las notas de uso que ayudan a reconocer un sentido coloquial y se alinean rutas y ejemplos. Se cambia la larga definición legal de `aceptar-herencia` por dos frases sencillas, conservando el matiz de las deudas según la ley del lugar. `cebar` sigue pendiente: reúne muchos sentidos y requiere una revisión que los conserve sin exceder las pautas. No se excluyen entradas. Fuentes DLE: [ablandahígos](https://dle.rae.es/ablandah%C3%ADgos), [besucón](https://dle.rae.es/besuc%C3%B3n), [despepitar](https://dle.rae.es/despepitar), [mala sangre](https://dle.rae.es/malasangre), [pocilga](https://dle.rae.es/pocilga), [pócima](https://dle.rae.es/p%C3%B3cima), [enrollar](https://dle.rae.es/enrollar), [fundir](https://dle.rae.es/fundir) y [aceptar](https://dle.rae.es/aceptar); Código Civil español, arts. 999–1003 y 1010: [BOE](https://www.boe.es/eli/es/rd/1889/07/24/%281%29/con/20250103). |

| 226 | `ulcera`, `varicela`, `vida-laboral`, `violencia-de-genero` | Se simplifican definiciones, sinónimos y ejemplos conservando cada ficha activa. Se documentan cinco rutas retiradas. «Llaga» no se reactiva porque figura en la lista local de palabras rechazadas; la evidencia queda anotada en la ruta y el lote. No se excluyen entradas. Fuentes: MedlinePlus [úlcera](https://medlineplus.gov/spanish/ency/article/003228.htm) y [varicela](https://medlineplus.gov/spanish/chickenpox.html); Seguridad Social [informe de vida laboral](https://www.seg-social.es/wps/portal/wss/internet/HerramientasWeb/755269e7-0449-4643-83d2-cf2b4fde1110/vlbc6?changeLanguage=es); BOE [Ley Orgánica 1/2004](https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760). |
| 227 | `acuchillar`, `acuerdo-extrajudicial`, `alicuota`, `bajista` | Se acortan las definiciones y se aclaran los sentidos activos de herir y alisar madera, llegar a un acuerdo sin juicio, repartir una parte o aplicar un porcentaje, y tocar el bajo o esperar una bajada en bolsa. Se documentan siete rutas retiradas; no se excluyen entradas. Fuentes DLE: [acuchillar](https://dle.rae.es/acuchillar), [alícuota](https://dle.rae.es/al%C3%ADcuota) y [bajista](https://dle.rae.es/bajista); BOE, Ley Orgánica 1/2025: [acuerdo extrajudicial](https://www.boe.es/buscar/act.php?id=BOE-A-2025-76). |
| 228 | `caciquismo`, `camafeo`, `capitalizar`, `cedazo` | Se separan sentidos y se aclaran definiciones, sinónimos y ejemplos. Se conservan los sentidos financieros de `capitalizar` y los dos usos de `cedazo`. Se retiran diez rutas de sinónimos. `criba` se mantiene como entrada independiente porque también tiene sentidos propios. Fuentes DLE: [caciquismo](https://dle.rae.es/caciquismo), [camafeo](https://dle.rae.es/camafeo), [capitalizar](https://dle.rae.es/capitalizar), [cedazo](https://dle.rae.es/cedazo) y [criba](https://dle.rae.es/criba). |
| 229 | `criba` | Se explica el utensilio o máquina que separa objetos por tamaño y el sentido de elegir con rigor. Se omite el uso botánico especializado. Se retiran cuatro rutas. La entrada queda activa y separada de `cedazo`; se actualizan la fusión y la capa de rebase que sobrescribían la ficha. Fuente DLE: [criba](https://dle.rae.es/criba). |
| 230 | `certificado-eficiencia-energetica`, `chinchon`, `cifrar`, `coinquilino` | Se explican el consumo y la calificación de un edificio, el juego de cartas, los sentidos de `cifrar` y la persona que comparte alquiler. Se retiran siete rutas. `codificar` queda como entrada independiente porque tiene sentidos propios. Fuentes: BOE, [Real Decreto 390/2021](https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176); DLE [chinchón](https://dle.rae.es/chinch%C3%B3n), [cifrar](https://dle.rae.es/cifrar), [codificar](https://dle.rae.es/codificar) y [coinquilino](https://dle.rae.es/coinquilino). |
| 231 | `codificar` | Se explica por separado escribir un mensaje con un código y ordenar varias leyes. Se retiran dos rutas. La ficha queda activa, separada de `cifrar`, y se actualiza la capa de rebase que sobrescribía su definición. Fuente DLE: [codificar](https://dle.rae.es/codificar). |
| 232 | `deficit-fiscal`, `demanda`, `desarraigar`, `descalabrar`, `extirpar` | Se acortan las definiciones y se aclaran los sentidos económicos, legales y físicos. Se documentan 15 cambios de rutas con motivos y evidencia. Se reactiva `extirpar`, que tenía un sentido médico propio y estaba absorbida por una fusión con `desarraigar`; no se excluyen entradas. Fuentes: Eurostat, [déficit público](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3ABudget_deficit); DLE [demanda](https://dle.rae.es/demanda), [desarraigar](https://dle.rae.es/desarraigar), [descalabrar](https://dle.rae.es/descalabrar) y [extirpar](https://dle.rae.es/extirpar). |
| 233 | `descargador`, `destajo`, `dolmen`, `gonorrea` | Se explican con frases cortas los sentidos de descargar archivos o una carga, cobrar según el trabajo, la forma del dolmen y la gonorrea. Se documentan diez rutas de sinónimos difíciles o confusas; no se excluyen entradas. Fuentes DLE: [descargador](https://dle.rae.es/descargador), [destajo](https://dle.rae.es/destajo), [dolmen](https://dle.rae.es/dolmen); MedlinePlus: [gonorrea](https://medlineplus.gov/spanish/gonorrhea.html). |
| 234 | `rescindir`, `retencion`, `sinusitis`, `tetanos` | Se acortan las definiciones y se aclaran los sentidos legales, fiscales y médicos. Se documentan ocho rutas difíciles o metalingüísticas; no se excluyen entradas. Fuentes DLE: [rescindir](https://dle.rae.es/rescindir), [retención](https://dle.rae.es/retenci%C3%B3n), [sinusitis](https://dle.rae.es/sinusitis), [tétanos](https://dle.rae.es/t%C3%A9tanos); MedlinePlus: [sinusitis](https://medlineplus.gov/spanish/sinusitis.html), [tétanos](https://medlineplus.gov/spanish/tetanus.html). |
| 235 | `abandono-escolar`, `afiliar`, `algoritmo`, `apoyabrazos` | Se explican directamente el abandono escolar, afiliarse, un algoritmo y el apoyabrazos. Se documentan ocho rutas retiradas; dos formas bloqueadas por el filtro local se sustituyen por frases claras. No se excluyen entradas. Fuentes DLE: [afiliar](https://dle.rae.es/afiliar), [algoritmo](https://dle.rae.es/algoritmo), [apoyabrazos](https://dle.rae.es/apoyabrazos), [reposabrazos](https://dle.rae.es/reposabrazos); OECD: [abandono escolar](https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/05/evaluating-post-pandemic-education-policies-and-combatting-student-absenteeism-beyond-covid-19_59efa4a4/a38f74b2-en.pdf#page=12); Comisión Europea: [abandono escolar prematuro](https://education.ec.europa.eu/education-levels/school-education/early-school-leaving). |
| 236 | `arn`, `arriate`, `atinar`, `aupa` | Se explican las siglas del ARN, los tres sentidos de `arriate`, los sentidos de `atinar` y los usos de `aúpa`. Se documentan cuatro rutas confusas o menos claras; no se excluyen entradas. Fuentes DLE: [ARN](https://dle.rae.es/arn), [arriate](https://dle.rae.es/arriate), [atinar](https://dle.rae.es/atinar), [aúpa](https://dle.rae.es/a%C3%BApa). |
| 237 | `candidiasis`, `capacho`, `cianuro`, `contratante` | Se simplifican la infección por Candida, dos usos de `capacho`, el grupo de sustancias llamadas `cianuro` y la persona u organización que hace un contrato. Se documentan siete rutas técnicas o confusas; no se excluyen entradas. Fuentes DLE: [candidiasis](https://dle.rae.es/candidiasis), [capacho](https://dle.rae.es/capacho), [cianuro](https://dle.rae.es/cianuro), [contratante](https://dle.rae.es/contratante); MedlinePlus: [infecciones por Candida](https://medlineplus.gov/spanish/yeastinfections.html); ATSDR: [cianuro](https://wwwn.cdc.gov/TSP/ToxFAQs/ToxFAQsDetails.aspx?faqid=71&toxid=19). |
| 238 | `deber-legal`, `declamar`, `demandado`, `demarcar` | Se acortan los sentidos de obligación, recitar o hablar en público, la parte a quien demandan y marcar límites. Se documentan nueve rutas difíciles, erróneas o bloqueadas por el filtro local; no se excluyen entradas. Fuentes DLE: [deber](https://dle.rae.es/deber), [legal](https://dle.rae.es/legal), [declamar](https://dle.rae.es/declamar), [demandado](https://dle.rae.es/demandado), [demarcar](https://dle.rae.es/demarcar). |
| 239 | `desamparo`, `desautorizar`, `desbrozar`, `deshojar` | Se explican falta de protección, retirar autoridad o permiso, limpiar hierbas y ramas, y quitar hojas o páginas. Se documentan ocho rutas difíciles, reflexivas o filtradas; no se excluyen entradas. Fuentes DLE: [desamparo](https://dle.rae.es/desamparo), [desautorizar](https://dle.rae.es/desautorizar), [desbrozar](https://dle.rae.es/desbrozar), [deshojar](https://dle.rae.es/deshojar). |
| 240 | `desincorporar`, `desmamar`, `docudrama`, `estilista` | Se explican separar algo de un grupo, dejar la leche materna o una costumbre, contar hechos reales con escenas actuadas y ayudar a elegir el aspecto de alguien o algo. Se documentan siete rutas confusas o filtradas; no se excluyen entradas. Fuentes DLE: [desincorporar](https://dle.rae.es/desincorporar), [desmamar](https://dle.rae.es/desmamar), [docudrama](https://dle.rae.es/docudrama), [estilista](https://dle.rae.es/estilista). |
| 241 | `inflamatorio`, `router`, `sarcopenia`, `adjudicar` | Se acortan las definiciones médicas y técnicas y se explica qué hace un router. Se conservan los sentidos de inflamación, pérdida muscular y asignación oficial o de responsabilidad. Se documentan siete rutas confusas o poco claras; no se excluyen entradas. Fuentes DLE: [inflamatorio](https://dle.rae.es/inflamatorio), [router](https://dle.rae.es/router), [sarcopenia](https://dle.rae.es/sarcopenia), [adjudicar](https://dle.rae.es/adjudicar); NIA: [sarcopenia](https://www.nia.nih.gov/health/falls-and-falls-prevention/falls-and-fractures-older-adults-causes-and-prevention). |
| 242 | `afianzar`, `agobiar`, `almiar`, `alojamiento-web` | Se explican las garantías, la carga excesiva, el montón de heno y el servicio para publicar una web. Se conserva el uso poco frecuente de `agobiar` con palabras sencillas. Se documentan nueve rutas difíciles, imprecisas o largas; no se excluyen entradas. Fuentes DLE: [afianzar](https://dle.rae.es/afianzar), [agobiar](https://dle.rae.es/agobiar), [almiar](https://dle.rae.es/almiar); Google Cloud: [alojamiento web](https://cloud.google.com/discover/what-is-web-hosting). |
| 243 | `aneurisma`, `apoyo-psicologico`, `asistente-personal`, `astrofisica` | Se explican el abultamiento de una arteria, la ayuda para la salud mental, el apoyo para la vida diaria y la física del espacio. Se conservan las decisiones de la persona asistida y los riesgos del aneurisma. Se documentan seis rutas técnicas o confusas; no se excluyen entradas. Fuentes: MedlinePlus ([aneurisma](https://medlineplus.gov/spanish/ency/article/001122.htm), [salud mental](https://medlineplus.gov/spanish/mentalhealth.html)); BOE [asistencia personal](https://www.boe.es/buscar/act.php?id=BOE-A-2006-21990); Sociedad Española de Astronomía [astrofísica](https://www.sea-astronomia.es/glosario/astrofisica). |
| 244 | `auditor`, `babero`, `ballet`, `barrote` | Se aclaran la revisión de cuentas, la prenda para proteger la ropa, la danza clásica y los usos de `barrote`. Se documentan cuatro rutas largas, técnicas o bloqueadas por el filtro local; no se excluyen entradas. Fuentes DLE: [auditor](https://dle.rae.es/auditor), [babero](https://dle.rae.es/babero), [ballet](https://dle.rae.es/ballet), [barrote](https://dle.rae.es/barrote). |
| 245 | `bautismo`, `biodiversidad`, `bioetica`, `biomedico` | Se explican el bautismo cristiano y otros ritos de agua, la variedad de seres vivos, las decisiones que estudia la bioética y la relación de lo biomédico con medicina y biología. Se documentan seis sinónimos técnicos o largos; no se excluyen entradas. Fuentes DLE: [bautismo](https://dle.rae.es/bautismo), [biodiversidad](https://dle.rae.es/biodiversidad), [bioética](https://dle.rae.es/bio%C3%A9tica), [biomédico](https://dle.rae.es/biom%C3%A9dico). |
| 246 | `boicot`, `buje`, `bujia`, `bumeran` | Se explican la protesta organizada, la pieza central de la rueda, los tres sentidos de `bujía` y el bumerán que puede volver. Se documentan cinco rutas difíciles, imprecisas o en inglés; no se excluyen entradas. Fuentes DLE: [boicot](https://dle.rae.es/boicot), [buje](https://dle.rae.es/buje), [bujía](https://dle.rae.es/buj%C3%ADa), [bumerán](https://dle.rae.es/bumer%C3%A1n). |
| 247 | `callada`, `cambiario`, `caperuza`, `caserio` | Se acortan las definiciones y se aclaran el cambio de monedas, las letras de cambio y los sentidos de caperuza y caserío. Se documentan siete cambios de ruta; «capucha» se excluye como sinónimo porque el filtro editorial local la bloquea. No se excluyen entradas. Fuentes DLE: [callada](https://dle.rae.es/callada), [cambiario](https://dle.rae.es/cambiario), [caperuza](https://dle.rae.es/caperuza), [caserío](https://dle.rae.es/caser%C3%ADo). |
| 248 | `cervical`, `chistar`, `ciberseguridad`, `cilindrada` | Se separan los sentidos relacionados con el cuello y las vértebras, se explican el sonido y la respuesta de `chistar`, se concreta qué protege la ciberseguridad y se aclara cómo se mide la cilindrada. Se documentan siete rutas difíciles o técnicas; no se excluyen entradas. Fuentes DLE: [cervical](https://dle.rae.es/cervical), [chistar](https://dle.rae.es/chistar), [ciberseguridad](https://dle.rae.es/ciberseguridad), [cilindrada](https://dle.rae.es/cilindrada). |
| 249 | `comorbilidad`, `constelacion`, `consuetudinario`, `decretar` | Se explica la presencia de varias enfermedades, los sentidos astronómicos de constelación, el uso de consuetudinario basado en costumbres y los sentidos de decidir, dictar y anotar de `decretar`. Se documentan siete rutas técnicas, abstractas o imprecisas; no se excluyen entradas. Fuentes DLE: [comorbilidad](https://dle.rae.es/comorbilidad), [constelación](https://dle.rae.es/constelaci%C3%B3n), [consuetudinario](https://dle.rae.es/consuetudinario), [decretar](https://dle.rae.es/decretar). |
| 250 | `degradar`, `descentrar`, `desfalcar`, `desleir` | Se acortan las definiciones y se aclaran los cargos, el deterioro, el daño y la humillación; se separan los sentidos físicos y mentales de `descentrar`; se explica el robo de dinero confiado y cómo se deslíe algo. Se documentan 15 rutas difíciles, poco claras o imprecisas. Se conservan `deteriorar`, `envilecer` y `estropear` como sinónimos de sentidos concretos de `degradar`, por fusión de sus entradas. No se excluyen entradas. Fuentes DLE: [degradar](https://dle.rae.es/degradar), [descentrar](https://dle.rae.es/descentrar), [desfalcar](https://dle.rae.es/desfalcar), [desleír](https://dle.rae.es/desle%C3%ADr). |
| 251 | `desocupacion`, `fisioterapia`, `formatear`, `fumigar` | Se separan la falta de trabajo y el espacio vacío; se explica la fisioterapia con su objetivo y algunos métodos; se aclara cómo se prepara un disco y que puede borrar datos; se explica la fumigación con ejemplos de uso. Se documentan ocho rutas difíciles, técnicas o imprecisas; no se excluyen entradas. Fuentes DLE: [desocupación](https://dle.rae.es/desocupaci%C3%B3n), [fisioterapia](https://dle.rae.es/fisioterapia), [formatear](https://dle.rae.es/formatear), [fumigar](https://dle.rae.es/fumigar). |
| 252 | `glaciar`, `rescision`, `residuos-peligrosos`, `resonancia` | Se explica el movimiento lento del hielo; se simplifica la rescisión de contratos sin omitir sus condiciones legales; se describe el riesgo de ciertos residuos y se aclaran los sentidos activos de resonancia. Se documentan diez rutas técnicas o metalingüísticas; no se excluyen entradas. Fuentes DLE: [glaciar](https://dle.rae.es/glaciar), [rescisión](https://dle.rae.es/rescisi%C3%B3n), [residuos](https://dle.rae.es/residuo), [resonancia](https://dle.rae.es/resonancia). |
| 253 | `restitucion`, `roaming`, `segregacion`, `tirada` | Se explican directamente la devolución o recuperación, el uso del móvil con otra red y la separación que limita derechos o servicios. En `tirada` se aclaran los sentidos de impresión, distancia y serie; se corrige la referencia imprecisa a una racha de suerte. Se documentan ocho rutas difíciles o inexactas; no se excluyen entradas. Fuentes: [restitución](https://dle.rae.es/restituci%C3%B3n), [roaming](https://www.enisa.europa.eu/sites/default/files/publications/National%20Roaming%20for%20Resilience.pdf), [segregación](https://dle.rae.es/segregaci%C3%B3n), [tirada](https://dle.rae.es/tirada). |
| 254 | `abogar`, `absolutismo`, `afasico`, `alegacion` | Se explican por separado la defensa en un juicio y el apoyo a una causa; se simplifica el poder concentrado en una persona; se aclaran los dos usos de afásico; se acorta alegación y se conserva su uso en trámites. Se documentan seis rutas difíciles o técnicas; se mantienen `interceder` y `mediar` como sinónimos válidos incorporados por la fusión. No se excluyen entradas. Fuentes: [abogar](https://dle.rae.es/abogar), [absolutismo](https://dle.rae.es/absolutismo), [afásico](https://dle.rae.es/af%C3%A1sico), [alegación](https://dle.rae.es/alegaci%C3%B3n), [MedlinePlus sobre afasia](https://medlineplus.gov/spanish/aphasia.html). |
| 255 | `alegal`, `altimetro`, `aluminosis`, `amnesia` | Se explica que algo alegal no está regulado ni prohibido; se define el altímetro por su función; se describe la aluminosis como un daño que debilita el hormigón; se aclara la pérdida de memoria sin añadir causas ni duración. Se documentan siete rutas difíciles o técnicas; no se excluyen entradas. Fuentes: [alegal](https://dle.rae.es/alegal), [altímetro](https://dle.rae.es/alt%C3%ADmetro), [aluminosis](https://dle.rae.es/aluminosis), [amnesia](https://dle.rae.es/amnesia), [MedlinePlus sobre pérdida de memoria](https://www.medlineplus.gov/spanish/ency/article/003257.htm). |
| 256 | `amortizar`, `angina-de-pecho`, `antiniebla`, `antirretroviral` | Se separan el pago de una deuda y el uso contable de `amortizar`; se explica la angina con la relación entre el dolor y el flujo de sangre al corazón; se aclara para qué sirve la luz antiniebla; se describe cómo los antirretrovirales ayudan a controlar el VIH. Se documentan siete rutas técnicas o poco claras; no se excluyen entradas. Fuentes: [amortizar](https://dle.rae.es/amortizar), [angina](https://dle.rae.es/angina), [MedlinePlus sobre angina](https://medlineplus.gov/spanish/angina.html), [antiniebla](https://dle.rae.es/antiniebla), [antirretroviral](https://dle.rae.es/antirretroviral), [MedlinePlus sobre medicinas para el VIH](https://medlineplus.gov/spanish/hivmedicines.html). |
| 257 | `aparear`, `apartadero`, `apatrida`, `aposito` | Se explican directamente sus significados con frases cortas; se ajustan sinónimos y ejemplos. «Gasa» se reemplaza porque nombra un tipo de apósito y está en la lista local de palabras rechazadas. Se documentan siete cambios de rutas; no se excluyen entradas. Fuentes: [aparear](https://dle.rae.es/aparear), [apartadero](https://dle.rae.es/apartadero), [apátrida](https://dle.rae.es/ap%C3%A1trida), [ACNUR sobre apatridia](https://www.acnur.org/apatridas), [apósito](https://dle.rae.es/ap%C3%B3sito). |
| 258 | `arraigo`, `arrebujar`, `asta`, `atascadero` | Se explican el vínculo personal con un lugar y su uso en algunos trámites de residencia; se separan el desorden de cosas flexibles y el abrigo de una persona; se aclaran el palo para una bandera y el lugar con barro; se simplifica el obstáculo de un proyecto. Se retiran tres sinónimos abstractos o poco comunes; no se excluyen entradas. Fuentes: [arraigo](https://dle.rae.es/arraigo), [Ministerio de Inclusión sobre arraigo social](https://www.inclusion.gob.es/es/web/migraciones/w/autorizacion-residencia-temporal-por-circunstancias-excepcionales.-arraigo-social), [arrebujar](https://dle.rae.es/arrebujar), [asta](https://dle.rae.es/asta), [atascadero](https://dle.rae.es/atascadero). |
| 259 | EN `anoint`, `pedestal`, `sounding-board`, `overflow` | Se explican directamente los usos del aceite y la elección para un cargo, la base y la frase sobre admirar a alguien, el panel que mejora el sonido y quien escucha ideas, y el exceso o desbordamiento. Se retiran doce rutas técnicas, antiguas o poco claras; «embrocate» nombra el uso de una loción y no los otros sentidos de «anoint»; no se excluyen entradas. Fuentes: [anoint](https://dictionary.cambridge.org/dictionary/english/anoint), [pedestal](https://dictionary.cambridge.org/dictionary/learner-english/pedestal), [put someone on a pedestal](https://dictionary.cambridge.org/dictionary/english/put-on-a-pedestal), [sounding board](https://dictionary.cambridge.org/dictionary/english/sounding-board?topic=expressing-and-asking-opinions), [overflow](https://dictionary.cambridge.org/dictionary/english/overflow). |
| 260 | EN `pith`, `reincarnate`, `seductive`, `guinea-pig` | Se acortan y separan los sentidos físicos y figurados, se sustituyen palabras menos comunes en las rutas y se alinean los ejemplos con sinónimos claros. Se documentan 18 rutas difíciles, técnicas o imprecisas; no se excluyen entradas. Fuentes: [pith](https://dictionary.cambridge.org/dictionary/english/pith), [reincarnate](https://dictionary.cambridge.org/dictionary/english/reincarnate), [seductive](https://dictionary.cambridge.org/dictionary/english/seductive), [guinea pig](https://dictionary.cambridge.org/dictionary/learner-english/guinea-pig). |
| 261 | EN `insemination`, `smear`, `spark-plug`, `celluloid` | Se simplifican cuatro definiciones largas y se separan los sentidos médicos, físicos, figurados y regionales. Los ejemplos muestran la ficha y su sinónimo en contexto; se documentan 13 rutas técnicas, confusas o demasiado generales. No se excluyen entradas. Fuentes: [insemination](https://dictionary.cambridge.org/dictionary/english/insemination), [smear](https://dictionary.cambridge.org/dictionary/english/smear), [spark plug](https://dictionary.cambridge.org/dictionary/english/spark-plug), [celluloid](https://dictionary.cambridge.org/dictionary/english/celluloid). |
| 262 | EN `gulf`, `germinate`, `inseminate`, `oasis` | Se explican con palabras comunes los sentidos físicos y figurados, se conserva la diferencia entre introducir semen y fecundar, y se sustituyen rutas técnicas, raras o poco precisas. Se documentan 20 cambios de rutas; no se excluyen entradas. Fuentes: [gulf](https://dictionary.cambridge.org/dictionary/english/gulf), [germinate](https://dictionary.cambridge.org/dictionary/english/germinate), [inseminate](https://dictionary.cambridge.org/dictionary/english/inseminate), [oasis](https://dictionary.cambridge.org/dictionary/english/oasis). |
| 263 | EN `sharpen`, `tarnish`, `airtight`, `take-by-storm` | Se separan los sentidos físicos y figurados con frases cortas, se sustituye la etiqueta de «verb phrase» por una explicación directa y se corrigen ejemplos para que suenen naturales. Se documentan 11 rutas técnicas, poco comunes o imprecisas; no se excluyen entradas. Fuentes: [sharpen](https://dictionary.cambridge.org/dictionary/english/sharpen), [tarnish](https://dictionary.cambridge.org/dictionary/english/tarnish), [airtight](https://dictionary.cambridge.org/dictionary/english/airtight), [take by storm](https://dictionary.cambridge.org/dictionary/english/take-by-storm). |
| 264 | EN `pedestrian`, `cement-3`, `fulcrum`, `stature` | Se separan las acepciones de persona que camina y algo aburrido, el uso físico y figurado de `cement`, el punto de apoyo de una palanca y los sentidos de altura y reputación de `stature`. Se documentan 10 rutas técnicas, poco comunes o fuera de sentido; no se excluyen entradas. Fuentes: [pedestrian](https://dictionary.cambridge.org/dictionary/english/pedestrian), [cement](https://dictionary.cambridge.org/dictionary/english/cement), [fulcrum](https://dictionary.cambridge.org/dictionary/english/fulcrum), [stature](https://dictionary.cambridge.org/dictionary/english/stature). |
| 265 | `autoliquidacion`, `autoservicio`, `balanza-comercial`, `baremo` | Se explican directamente el cálculo y pago de impuestos, la venta sin ayuda, el intercambio de bienes con otros países y las reglas para puntuar. Se corrigen los ejemplos y se documentan 10 rutas difíciles o poco claras. No se excluyen entradas. Fuentes: [autoliquidación](https://dle.rae.es/autoliquidaci%C3%B3n), [autoservicio](https://dle.rae.es/autoservicio), [Agencia Tributaria sobre el saldo comercial](https://sede.agenciatributaria.gob.es/Sede/estadisticas/estadisticas-impuesto/resultados-economicos-tributarios-impuesto-sobre-anadido/metodologia/variables-objeto-explotacion-analisis/3-magnitudes-economicas/3_5-saldo-balanza-comercial.html), [baremo](https://dle.rae.es/baremo). |
| 266 | ES `base-de-datos`, `bocio`, `cachava`, `calculos-renales`; EN `catapult`, `one-eyed`, `phlegm`, `relight` | Se separan las acepciones con frases breves, se cambian términos médicos o técnicos por palabras comunes y se alinean los ejemplos con sinónimos claros. Se documentan 15 decisiones sobre rutas difíciles o rechazadas por el filtro local. No se excluyen entradas completas. Fuentes: [base de datos](https://edea.juntadeandalucia.es/bancorecursos/file/42a59ff5-828d-4b97-b10b-6c4ffdcaac6d/1/es-an_2021050712_9130050.zip/1_bases_de_datos_definicin.html?temp.hb=true&temp.hn=true), [bocio](https://dle.rae.es/bocio), [cachava](https://dle.rae.es/cachava), [MedlinePlus sobre cálculos renales](https://medlineplus.gov/kidneystones.html), [catapult](https://dictionary.cambridge.org/dictionary/learner-english/catapult), [one-eyed](https://www.collinsdictionary.com/dictionary/english/one-eyed), [phlegm](https://dictionary.cambridge.org/dictionary/english/phlegm), [relight](https://dictionary.cambridge.org/dictionary/english/relight). |
| 267 | ES `calefactor`, `calistenia`, `camaleonico`, `carear`; EN `shepherd`, `eat-away`, `merry-go-round`, `nightmare` | Se explican directamente los sentidos y se separan con frases breves. Los ejemplos muestran el uso y las acepciones principales. Se documentan 14 decisiones sobre sinónimos poco claros, menos comunes o rechazados por el filtro. No se excluyen entradas completas. Fuentes: [calefactor](https://dle.rae.es/calefactor), [calistenia](https://dle.rae.es/calistenia), [camaleónico](https://dle.rae.es/camale%C3%B3nico), [carear](https://dle.rae.es/carear), [shepherd](https://dictionary.cambridge.org/us/dictionary/english/shepherd), [eat away at](https://dictionary.cambridge.org/dictionary/english/eat-away-at), [merry-go-round](https://dictionary.cambridge.org/dictionary/english/merry-go-round), [nightmare](https://dictionary.cambridge.org/us/dictionary/english/nightmare). |
| 268 | ES `caries`, `caseina`, `celiaquia`, `cian`; EN `stormy`, `gadfly`, `numb`, `stony` | Se acortan las definiciones y se explican directamente sus sentidos. Se distingue `numb` (activo) de `numb-5` (excluido antes; no se reactiva). Se documentan 16 decisiones sobre rutas técnicas, repetitivas o menos claras; no hay exclusiones nuevas de entradas. Fuentes: [caries](https://dle.rae.es/caries), [caseína](https://dle.rae.es/case%C3%ADna), [celiaquía](https://dle.rae.es/celiaqu%C3%ADa), [NIDDK sobre celiaquía](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/definition-facts), [cian](https://dle.rae.es/cian), [stormy](https://dictionary.cambridge.org/dictionary/english/stormy), [gadfly](https://dictionary.cambridge.org/dictionary/english/gadfly), [numb](https://dictionary.cambridge.org/dictionary/english/numb), [stony](https://dictionary.cambridge.org/dictionary/english/stony). |
| 269 | ES `cirrosis`, `damajuana`, `descentralizacion`, `desmarque`; EN `thunder-2`, `catalyze`, `milestone`, `shapeless` | Se explican directamente las cicatrices de la cirrosis, la forma y el uso de una damajuana, el reparto de poder y el movimiento de un jugador; se acortan los sentidos químicos y figurados de `catalyze` y los dos sentidos de `milestone`. Se documentan 16 decisiones sobre rutas técnicas o menos claras; `garrafa` no se reactiva porque el filtro local la rechaza. No se excluyen entradas. Fuentes: [cirrosis (NIDDK)](https://www.niddk.nih.gov/health-information/liver-disease/cirrhosis/definition-facts), [damajuana](https://dle.rae.es/damajuana), [descentralizar](https://dle.rae.es/descentralizar), [desmarque](https://dle.rae.es/desmarque), [thunder](https://dictionary.cambridge.org/dictionary/english/thunder), [catalyze](https://dictionary.cambridge.org/dictionary/english/catalyze), [milestone](https://dictionary.cambridge.org/dictionary/english/milestone), [shapeless](https://dictionary.cambridge.org/dictionary/english/shapeless). |

El runtime `sinonimia-v6495` contiene las prioridades 221–303. Los verificadores focales comprueban las fichas revisadas, sus ejemplos y sinónimos, sus capas editoriales, el ledger, las fusiones y las rutas retiradas; `screen-easy-language-candidates.cjs` solo prioriza la revisión manual. El runtime tiene 11.999 fichas ES y 13.969 EN; el registro cuenta 1.746 entradas ES revisadas y 1.427 pendientes, y 211 EN revisadas y 2.634 pendientes. La siguiente cola ES empieza por `arritmia`, `asumir`, `atmosfera` y `atribucion`; la EN, por `course`, `impeachment`, `mythology` y `navigate`. `pocima-3` sigue apareciendo por su nota de uso informal, que ayuda a distinguir ese sentido de una bebida medicinal; ya fue revisada en la prioridad 202. `A esparragar` está excluida por usar un lema incompleto y no se cuenta como activa. No se excluyeron fichas completas en las prioridades 294–303.

## Correcciones de prioridad 270–294

Las prioridades siguientes amplían la revisión de definiciones, sinónimos y ejemplos. Las entradas excluidas se muestran aparte de las voces activas; las decisiones y su evidencia constan en las fuentes editoriales del lote.

| Prioridad | Entradas activas revisadas | Decisión editorial |
|---|---|---|
| 270 | ES `desmentido`, `desnutricion`, `duelo`, `elefantiasis`; EN `back-off`, `chasm`, `round2468-madden-mental`, `shelving` | Se revisan definiciones, sinónimos y ejemplos en contexto; 13 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/desmentido), [2](https://dle.rae.es/desnutrici%C3%B3n), [3](https://dle.rae.es/duelo), [4](https://dle.rae.es/elefantiasis), [5](https://www.medlineplus.gov/ency/article/000404.htm), [6](https://dictionary.cambridge.org/dictionary/english/back-off), [7](https://dictionary.cambridge.org/dictionary/english/chasm), [8](https://www.collinsdictionary.com/us/dictionary/english/madden). |
| 271 | ES `empalidecer`, `empaquetar`, `ergonomia`, `escepticismo`; EN `alight`, `bedroom-2`, `small-change`, `standoffish` | Se revisan definiciones, sinónimos y ejemplos en contexto; 16 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/empalidecer), [2](https://dle.rae.es/empaquetar), [3](https://dle.rae.es/ergonom%C3%ADa), [4](https://dle.rae.es/escepticismo), [5](https://dictionary.cambridge.org/dictionary/english/standoffish), [6](https://dictionary.cambridge.org/dictionary/english/alight), [7](https://dictionary.cambridge.org/dictionary/english/bedroom), [8](https://dictionary.cambridge.org/dictionary/english/small-change). |
| 272 | ES `euribor`, `fibromialgia`, `fiscalidad`, `frotis`; EN `round3267-winding-story`, `round3272-wintry-manner`, `sickly-sweet`, `unruly` | Se revisan definiciones, sinónimos y ejemplos en contexto; 19 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://www.bde.es/webbe/en/estadisticas/recursos/glosario/conceptos/euribor.html), [2](https://www.cdc.gov/arthritis/fibromyalgia/index.html), [3](https://www.nhs.uk/conditions/fibromyalgia/symptoms/), [4](https://dle.rae.es/fiscalidad), [5](https://www.medlineplus.gov/spanish/ency/article/003665.htm), [6](https://dictionary.cambridge.org/dictionary/english/winding), [7](https://dictionary.cambridge.org/dictionary/english/unruly), [8](https://dictionary.cambridge.org/dictionary/english/wintry). |
| 273 | ES `influencer`, `insulina`, `manija`, `reutilizacion`; EN `bony-3`, `cola`, `misshapen`, `shoot` | Se revisan definiciones, sinónimos y ejemplos en contexto; 13 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/influencer), [2](https://dle.rae.es/insulina), [3](https://www.medlineplus.gov/spanish/druginfo/meds/a682611-es.html), [4](https://dle.rae.es/manija), [5](https://dle.rae.es/agarradera), [6](https://dle.rae.es/reutilizar), [7](https://dictionary.cambridge.org/dictionary/english/bony), [8](https://dictionary.cambridge.org/dictionary/english/misshapen). |
| 274 | ES `riesgo-de-incendio-forestal`, `sanatorio`, `sinhogarismo`, `smishing`; EN `orchestra`, `patrol`, `pickup`, `scan` | Se revisan definiciones, sinónimos y ejemplos en contexto; 18 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Se documentan 2 decisiones de sentido. Fuentes: [1](https://dle.rae.es/riesgo), [2](https://dle.rae.es/sanatorio), [3](https://dle.rae.es/sinhogarismo), [4](https://www.feantsa.org/what-is-homelessness), [5](https://www.incibe.es/sites/default/files/docs/poster-smishing.pdf), [6](https://dictionary.cambridge.org/dictionary/english/scan), [7](https://dictionary.cambridge.org/dictionary/english/orchestra), [8](https://dictionary.cambridge.org/dictionary/english/patrol). |
| 275 | ES `sostenible`, `teleasistencia`, `telemedicina`, `tendinitis`; EN `demonstrator`, `nature`, `overcome`, `theory` | Se revisan definiciones, sinónimos y ejemplos en contexto; 17 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/sostenible), [2](https://dle.rae.es/teleasistencia), [3](https://dle.rae.es/telemedicina), [4](https://dle.rae.es/tendinitis), [5](https://medlineplus.gov/spanish/tendinitis.html), [6](https://dictionary.cambridge.org/dictionary/english/theory), [7](https://dictionary.cambridge.org/dictionary/english/demonstrator), [8](https://dictionary.cambridge.org/dictionary/english/nature). |
| 276 | ES `tenencia`, `testigo-de-cargo`, `transfobia`, `travestismo`; EN `placebo`, `platform`, `relief`, `roll` | Se revisan definiciones, sinónimos y ejemplos en contexto; 19 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/tenencia), [2](https://diccionariousual.poder-judicial.go.cr/index.php/diccionario/testigo-de-cargo), [3](https://www.boe.es/buscar/act.php?id=BOE-A-2023-5366), [4](https://dle.rae.es/travestismo), [5](https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763), [6](https://www.apa.org/topics/lgbtq/transgender-people-gender-identity-gender-expression), [7](https://dictionary.cambridge.org/dictionary/english/placebo), [8](https://dictionary.cambridge.org/dictionary/english/platform). |
| 277 | ES `tribunal-constitucional`, `tutor-legal`, `usura`, `violacion`; EN `skim`, `straw-man`, `subscribe`, `tab` | Se revisan definiciones, sinónimos y ejemplos en contexto; 8 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dpej.rae.es/lema/tribunal-constitucional-%28tc%29/boe), [2](https://diccionariousual.poder-judicial.go.cr/index.php/diccionario/testigo-de-cargo), [3](https://dle.rae.es/usura), [4](https://dle.rae.es/violaci%C3%B3n), [5](https://dpej.rae.es/lema/tutela/boe), [6](https://www.apa.org/topics/lgbtq/transgender-people-gender-identity-gender-expression), [7](https://dictionary.cambridge.org/dictionary/english/skim), [8](https://dictionary.cambridge.org/dictionary/english/straw-man). |
| 278 | ES `abdicacion`, `ablacion`, `abolicionismo`, `almocafre`; EN `certified-translation`, `circumstantial-evidence`, `claim`, `consortium` | Se revisan definiciones, sinónimos y ejemplos en contexto; 8 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/abdicaci%C3%B3n), [2](https://dle.rae.es/ablaci%C3%B3n), [3](https://dle.rae.es/abolicionismo), [4](https://dle.rae.es/almocafre), [5](https://dle.rae.es/zarcillo), [6](https://www.cancer.gov/publications/dictionaries/cancer-terms/def/ablation), [7](https://www.iti.org.uk/find-professional-translator-interpreter/official-translations.html), [8](https://www.atanet.org/client-assistance/what-is-a-certified-translation/). |
| 279 | ES `alta-voluntaria`, `amoral`, `amovible`, `anticientifico`; EN `consultation`, `rust`, `stalk` | Se revisan definiciones, sinónimos y ejemplos en contexto; 6 rutas se documentan y 1 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188), [2](https://www.boe.es/eli/es/rd/2015/02/06/69/con), [3](https://dle.rae.es/amoral), [4](https://dle.rae.es/amovible), [5](https://dle.rae.es/anticient%C3%ADfico), [6](https://dictionary.cambridge.org/dictionary/english/consultation), [7](https://dictionary.cambridge.org/dictionary/english/rust), [8](https://dictionary.cambridge.org/dictionary/english/stalk). |
| 280 | ES `anticuerpo`, `arbitrar`, `aromaterapia`, `arpillera`; EN `collaborator`, `halter`, `mister`, `stroke` | Se revisan definiciones, sinónimos y ejemplos en contexto; 6 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/anticuerpo), [2](https://www.cancer.gov/publications/dictionaries/cancer-terms/def/antibody), [3](https://dle.rae.es/arbitrar), [4](https://dle.rae.es/aromaterapia), [5](https://www.nccih.nih.gov/health/aromatherapy), [6](https://dle.rae.es/arpillera), [7](https://dictionary.cambridge.org/dictionary/english/stroke), [8](https://dictionary.cambridge.org/dictionary/english/collaborator). |
| 281 | ES `aspereza`, `autoctono`, `autoexclusion`, `autogolpe`; EN `percussion`, `pitchfork`, `remand`, `resolution` | Se revisan definiciones, sinónimos y ejemplos en contexto; 14 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/aspereza), [2](https://dle.rae.es/aut%C3%B3ctono), [3](https://dle.rae.es/autoexclusi%C3%B3n), [4](https://www.gamblingcommission.gov.uk/public-and-players/page/self-exclusion), [5](https://dle.rae.es/autogolpe), [6](https://dictionary.cambridge.org/dictionary/english/percussion), [7](https://medlineplus.gov/ency/article/002281.htm), [8](https://dictionary.cambridge.org/dictionary/english/pitchfork). |
| 282 | ES `autografo`, `azuzar`, `balcanizar`, `beatificar`; EN `spit`, `step`, `term`, `visibility` | Se revisan definiciones, sinónimos y ejemplos en contexto; 10 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/aut%C3%B3grafo), [2](https://dle.rae.es/azuzar), [3](https://dle.rae.es/balcanizar), [4](https://dle.rae.es/beatificar), [5](https://dictionary.cambridge.org/dictionary/english/spit), [6](https://dictionary.cambridge.org/dictionary/english/step), [7](https://dictionary.cambridge.org/dictionary/english/term), [8](https://dictionary.cambridge.org/dictionary/english/visibility). |
| 283 | ES `bendecir`, `bigamia`, `bilinguismo`, `buzon-voz`; EN `channel`, `chip`, `choking`, `club` | Se revisan definiciones, sinónimos y ejemplos en contexto; 9 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/bendecir), [2](https://dle.rae.es/bigamia), [3](https://dle.rae.es/biling%C3%BCismo), [4](https://dle.rae.es/buz%C3%B3n), [5](https://dictionary.cambridge.org/dictionary/learner-english/channel), [6](https://dictionary.cambridge.org/dictionary/english/chip), [7](https://www.oxfordlearnersdictionaries.com/definition/american_english/choke_1), [8](https://dictionary.cambridge.org/dictionary/english/club). |
| 284 | ES `cachaza`, `calderero`, `calumniar`, `carca`; EN `conspiracy`, `contactless-payment`, `coronavirus`, `corrupt` | Se revisan definiciones, sinónimos y ejemplos en contexto; 12 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Se documentan 1 decisiones de sentido. Fuentes: [1](https://dle.rae.es/cachaza), [2](https://dle.rae.es/calderero), [3](https://dle.rae.es/calumniar), [4](https://dle.rae.es/carca), [5](https://dictionary.cambridge.org/dictionary/english/conspiracy), [6](https://dictionary.cambridge.org/dictionary/english/contactless), [7](https://dictionary.cambridge.org/dictionary/english/coronavirus), [8](https://dictionary.cambridge.org/us/dictionary/learner-english/corrupt). |
| 285 | ES `carestia`, `carpaccio`, `cartografiar`, `catatonia`; EN `crest`, `deposit-contract`, `gambit`, `haiku` | Se revisan definiciones, sinónimos y ejemplos en contexto; 5 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Se documentan 2 decisiones de sentido. Fuentes: [1](https://dle.rae.es/carest%C3%ADa), [2](https://dle.rae.es/carpaccio), [3](https://dle.rae.es/cartografiar), [4](https://www.rcpsych.ac.uk/patients-and-carers/mental-illnesses-and-mental-health-problems/catatonia), [5](https://dictionary.cambridge.org/dictionary/english/crest), [6](https://www.jlanotarios.com/en_GB/blog/que-es-el-contrato-de-arras.html), [7](https://www.oxfordlearnersdictionaries.com/definition/english/gambit), [8](https://www.poetryfoundation.org/education/glossary/haiku-or-hokku). |
| 286 | ES `catavino`, `causalidad`, `cautivar`, `censo`; EN `minister`, `mole`, `partner`, `pastry` | Se revisan definiciones, sinónimos y ejemplos en contexto; 15 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Se documentan 3 decisiones de sentido. Fuentes: [1](https://dle.rae.es/catavino), [2](https://dle.rae.es/causalidad), [3](https://dle.rae.es/cautivar), [4](https://dle.rae.es/censo), [5](https://dictionary.cambridge.org/dictionary/english/minister), [6](https://dictionary.cambridge.org/dictionary/english/mole), [7](https://dictionary.cambridge.org/dictionary/english/partner), [8](https://dictionary.cambridge.org/dictionary/english/pastry). |
| 287 | ES `chasco`, `chismear`, `churrero`, `ciudadania`; EN `performance`, `pick`, `pick-out`, `picket` | Se revisan definiciones, sinónimos y ejemplos en contexto; 14 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Se documentan 1 decisiones de sentido. Fuentes: [1](https://dle.rae.es/chasco), [2](https://dle.rae.es/fiasco), [3](https://dle.rae.es/chismear), [4](https://dle.rae.es/churrero), [5](https://www.diccionariogastronomico.es/termino/churrera), [6](https://dle.rae.es/ciudadan%C3%ADa), [7](https://dictionary.cambridge.org/dictionary/english/performance), [8](https://dictionary.cambridge.org/dictionary/english/pick). |
| 288 | ES `colirio`, `contaduria`, `cortisol`, `cuadriplejico`; EN `pivot`, `shared-housing`, `sharpness` | Se revisan definiciones, sinónimos y ejemplos en contexto; 5 rutas se documentan y 1 fichas se excluyen con motivo y evidencia. Se documentan 2 decisiones de sentido. Fuentes: [1](https://dle.rae.es/colirio), [2](https://dle.rae.es/contadur%C3%ADa), [3](https://dle.rae.es/cortisol), [4](https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-cortisol/), [5](https://tesauropsicologia.copmadrid.org/es/index.php?%2Ftetraplejia=&tema=3620), [6](https://www.asia-spinalinjury.org/wp-content/uploads/2024/09/TSCIR-ISNCSCI-Spanish-final.pdf), [7](https://www.cambridge.gov.uk/media/7300/interim-housing-strategy-statement-2017.pdf), [8](https://dictionary.cambridge.org/dictionary/english/plaster). |
| 289 | ES `cuorum`, `custodiar`, `derogacion`, `desabrochar`; EN `ssl-certificate`, `stump`, `symptom`, `tell-off` | Se revisan definiciones, sinónimos y ejemplos en contexto; 8 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/cu%C3%B3rum), [2](https://dle.rae.es/custodiar), [3](https://dpej.rae.es/lema/derogar/boe), [4](https://temporalweb.asale.org/diccionario-estudiante/desabrochar), [5](https://dictionary.cambridge.org/dictionary/english/ssl-certificate), [6](https://csrc.nist.gov/glossary/term/Transport_Layer_Security), [7](https://dictionary.cambridge.org/dictionary/english/stump), [8](https://medlineplus.gov/spanish/ency/article/002293.htm). |
| 290 | ES `descaro`, `desclasificar`, `desclavar`, `desinflamar`; EN `annulment-of-marriage`, `cease-and-desist`, `contract-of-sale`, `conventional` | Se revisan definiciones, sinónimos y ejemplos en contexto; 14 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/descaro), [2](https://dle.rae.es/desclasificar), [3](https://dle.rae.es/desclavar), [4](https://dem.colmex.mx/ver/desclavar), [5](https://dle.rae.es/desinflamar), [6](https://dictionary.cambridge.org/dictionary/english/annulment), [7](https://www.gov.uk/how-to-annul-marriage), [8](https://www.law.cornell.edu/wex/cease_and_desist_letter). |
| 291 | ES `deslumbrar`, `dolencia`, `dosis-de-refuerzo`, `emplazar`; EN `copd`, `crater`, `crawl`, `guardian` | Se revisan definiciones, sinónimos y ejemplos en contexto; 14 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/deslumbrar), [2](https://dle.rae.es/dolencia), [3](https://dle.rae.es/emplazar), [4](https://www.sanidad.gob.es/areas/promocionPrevencion/vacunaciones/covid19/Historico_COVID-19/docs/COVID-19_Guia_utilizacion_vacunas_personalsanitario.pdf), [5](https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/), [6](https://health.nih.gov/health-topics-a-z/copd), [7](https://dictionary.cambridge.org/dictionary/learner-english/crater), [8](https://dictionary.cambridge.org/dictionary/english/crawl). |
| 292 | ES `escarapela`, `esvastica`, `eventual`, `exhumar`; EN `monogamy`, `mortgage-broker`, `neutral`, `neutrality` | Se revisan definiciones, sinónimos y ejemplos en contexto; 14 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Fuentes: [1](https://dle.rae.es/escarapela), [2](https://dle.rae.es/esv%C3%A1stica), [3](https://dle.rae.es/eventual), [4](https://dle.rae.es/exhumar), [5](https://www.oxfordlearnersdictionaries.com/us/definition/english/monogamy), [6](https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-lender-and-a-mortgage-broker-en-130/), [7](https://www.consumer.ftc.gov/articles/shopping-mortgage-faqs), [8](https://www.oxfordlearnersdictionaries.com/definition/english/neutral_1). |
| 293 | ES `faringitis`, `feudo`, `filtracion-de-datos`, `intersexualidad`; EN `nucleus`, `overwhelm`, `path`, `platinum` | Se revisan definiciones, sinónimos y ejemplos en contexto; 15 rutas se documentan y 0 fichas se excluyen con motivo y evidencia. Se documentan 1 decisiones de sentido. Fuentes: [1](https://medlineplus.gov/spanish/throatdisorders.html), [2](https://medlineplus.gov/spanish/ency/article/000655.htm), [3](https://dle.rae.es/feudo), [4](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales-notificacion), [5](https://www.ohchr.org/sites/default/files/Documents/Issues/Discrimination/LGBT/FactSheets/UNFE_FactSheet_Intersex_EN.pdf), [6](https://dictionary.cambridge.org/dictionary/english/nucleus), [7](https://dictionary.cambridge.org/us/dictionary/english/overwhelm), [8](https://www.oxfordlearnersdictionaries.com/us/definition/english/overwhelm). |
| 294 | ES `invocar`, `keroseno`, `pediculosis`, `resonancia-magnetica`; EN `play`, `screen`, `solvency`, `spin-off` | Se simplifican sentidos de ayuda, combustible, salud y pruebas médicas. En inglés se separan sentidos frecuentes de varios lemas. Se alinean ejemplos y sinónimos. No se excluyen entradas ni acepciones. Fuentes: [invocar](https://dle.rae.es/invocar), [queroseno](https://dle.rae.es/queroseno), [piojos](https://medlineplus.gov/spanish/headlice.html), [resonancia magnética](https://medlineplus.gov/spanish/ency/article/003335.htm), [play](https://dictionary.cambridge.org/dictionary/english/play), [screen](https://dictionary.cambridge.org/dictionary/english/screen), [solvency](https://dictionary.cambridge.org/dictionary/english/solvency), [spin-off](https://dictionary.cambridge.org/dictionary/english/spin-off). |
| 295 | ES `sintomatologia`, `supernova`, `supositorio`, `tosferina`; EN `spirit`, `sport`, `spring`, `succession` | Se simplifican cuatro definiciones por idioma y se alinean ejemplos y sinónimos. Se conservan los sentidos principales; se documentan 23 cambios de rutas. No se excluyen entradas. Fuentes: [sintomatología](https://dle.rae.es/sintomatolog%C3%ADa), [supernova](https://science.nasa.gov/universe/whats-a-nova-inside-the-chaos-of-erupting-and-exploding-stars/), [supositorio](https://dle.rae.es/supositorio), [NCI](https://www.cancer.gov/publications/dictionaries/cancer-terms/def/suppository), [tosferina](https://dle.rae.es/tosferina), [MedlinePlus](https://medlineplus.gov/spanish/whoopingcough.html), [spirit](https://dictionary.cambridge.org/dictionary/english/spirit), [sport](https://dictionary.cambridge.org/dictionary/english/sport), [spring](https://dictionary.cambridge.org/dictionary/english/spring), [succession](https://dictionary.cambridge.org/dictionary/english/succession). |
| 296 | ES `traspaso`, `traumatologo`, `venida`, `vista-oral`; EN `cathedral`, `cleavage`, `conjunctivitis`, `gesture` | Se simplifican cuatro definiciones por idioma y se alinean ejemplos y sinónimos. Se conservan los sentidos principales; se documentan 13 cambios de rutas. No se excluyen entradas. Fuentes: [traspaso](https://dem.colmex.mx/ver/traspaso), [DLE estudiante](https://temporalweb.asale.org/diccionario-estudiante/traspaso), [traumatología](https://dem.colmex.mx/ver/traumatologia), [vista oral](https://academia.org.do/2013/04/09/vista-oral/), [cathedral](https://www.oxfordlearnersdictionaries.com/definition/english/cathedral), [cleavage](https://dictionary.cambridge.org/us/dictionary/english/cleavage), [conjunctivitis](https://www.nhs.uk/conditions/conjunctivitis/), [gesture](https://dictionary.cambridge.org/dictionary/english/gesture). |
| 297 | ES `vivienda-habitual`, `abrasion`, `adenovirus`, `afonia`; EN `mineral`, `model`, `nail`, `operate` | Se simplifican ocho definiciones y se ajustan rutas y ejemplos en contexto. Se conservan los sentidos principales; se documentan 15 cambios de rutas. No se excluyen entradas. Fuentes: [vivienda habitual](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/ganancias-excluidas-gravamen-supuestos-reinversion/transmision-vivienda-habitual-reinversion-importe/requisitos-condiciones-aplicacion-exencion/concepto-vivienda-habitual.html), [abrasión](https://dle.rae.es/abrasi%C3%B3n), [adenovirus](https://www.cdc.gov/adenovirus/es/about/acerca-del-adenovirus.html), [afonía](https://dle.rae.es/afon%C3%ADa), [semFYC](https://www.semfyc.es/recursos-ciudadania/guia-practica/27/275), [mineral](https://dictionary.cambridge.org/dictionary/english/mineral), [mineral water](https://dictionary.cambridge.org/us/dictionary/english/mineral-water), [model](https://dictionary.cambridge.org/dictionary/english/model), [nail](https://dictionary.cambridge.org/dictionary/english/nail), [operate](https://dictionary.cambridge.org/dictionary/english/operate). |
| 298 | ES `alforja`, `alopecia`, `amotinado`, `ampuloso`; EN `panic`, `relocation`, `return`, `romantic` | Se simplifican ocho definiciones y se ajustan rutas y ejemplos en contexto. Se conservan los sentidos principales; se documentan 14 cambios de rutas. No se excluyen entradas. Fuentes: [alforja](https://dle.rae.es/alforja), [alopecia](https://dle.rae.es/alopecia), [amotinado](https://dle.rae.es/amotinado), [ampuloso](https://dle.rae.es/ampuloso), [panic](https://dictionary.cambridge.org/dictionary/english/panic), [relocation](https://dictionary.cambridge.org/dictionary/english/relocation), [return](https://dictionary.cambridge.org/dictionary/english/return), [romantic](https://dictionary.cambridge.org/dictionary/english/romantic). |
| 299 | ES `andana`, `androginia`, `anestesia`, `anfora`; EN `seat`, `sensitivity`, `sepsis`, `serum` | Se acortan ocho definiciones y se alinean ejemplos y rutas. Se corrige el sentido de `andana` según el DLE; se retira «blood poisoning» porque no describe con precisión la sepsis. Se documentan 11 decisiones sobre rutas y se añaden cuatro frases claras. No se excluyen entradas. Fuentes: [andana](https://dle.rae.es/andana), [androginia](https://dle.rae.es/androginia), [andrógino](https://dle.rae.es/andr%C3%B3gino), [anestesia](https://dle.rae.es/anestesia), [ánfora](https://dle.rae.es/%C3%A1nfora), [seat](https://dictionary.cambridge.org/dictionary/english/seat), [sensitivity](https://dictionary.cambridge.org/dictionary/english/sensitivity), [sepsis](https://www.cdc.gov/sepsis/about/), [blood poisoning](https://www.sepsis.org/sepsisand/blood-poisoning/), [serum](https://dictionary.cambridge.org/dictionary/english/serum). |
| 300 | ES `anglofono`, `anglohablante`, `angloparlante`, `antibacteriano`, `anticoagulante`, `antifeminismo`; EN `slot-machine`, `splinter`, `stability`, `stabilizer` | Se sustituyen definiciones largas o metalingüísticas por explicaciones directas y breves; se ajustan ejemplos y sinónimos. `Anglohablante` y `angloparlante` quedan como entradas activas separadas, no como exclusiones. Se documentan 9 rutas retiradas y se añade una frase clara para `anticoagulante`. No se excluyen entradas. Fuentes: [anglófono](https://dle.rae.es/angl%C3%B3fono), [anglohablante](https://dem.colmex.mx/ver/anglohablante), [angloparlante](https://dem.colmex.mx/ver/angloparlante), [antibacteriano](https://dle.rae.es/antibacteriano), [anticoagulante](https://dle.rae.es/anticoagulante), [antifeminismo](https://dle.rae.es/antifeminismo), [anticoagulantes (NHS)](https://www.nhs.uk/medicines/anticoagulants/), [slot machine](https://dictionary.cambridge.org/dictionary/english/slot-machine), [splinter](https://dictionary.cambridge.org/dictionary/english/splinter), [stability](https://dictionary.cambridge.org/dictionary/learner-english/stability), [stabilizer](https://dictionary.cambridge.org/dictionary/english/stabilizer). |
| 301 | ES `antiheroe`, `antipolilla`, `anverso`, `aplatanar`; EN `sting`, `stone`, `subscript`, `suck` | Se acortan ocho definiciones y se expresan directamente sus sentidos. Se conservan los usos principales de `anverso`, `stone` y `sting`; se alinean ejemplos y sinónimos. Se documentan 12 rutas retiradas y 12 frases claras añadidas. No se excluyen entradas. Fuentes: [antihéroe](https://dle.rae.es/antih%C3%A9roe), [antipolilla](https://dle.rae.es/antipolilla), [anverso](https://dle.rae.es/anverso), [aplatanar](https://dle.rae.es/aplatanar), [sting](https://dictionary.cambridge.org/dictionary/english/sting), [stone](https://dictionary.cambridge.org/dictionary/english/stone), [subscript](https://dictionary.cambridge.org/dictionary/english/subscript), [suck](https://dictionary.cambridge.org/dictionary/english/suck). |
| 302 | ES `apostolico`, `apoyo-emocional`, `apoyo-escolar`, `arancelario`; EN `syncope`, `technology`, `text`, `aggravating-circumstance` | Se explican directamente ocho sentidos y se alinean definiciones, sinónimos y ejemplos. Se conservan los sentidos activos de `apostolico`, `syncope`, `text` y `technology`; se mantiene la nota de ayuda profesional en `apoyo-emocional` y la variación legal de `aggravating-circumstance`. Se documentan 18 rutas retiradas y 15 añadidas. No se excluyen entradas. Fuentes: [apostólico](https://dle.rae.es/apost%C3%B3lico), [arancelario](https://dle.rae.es/arancelario), [syncope](https://www.gloshospitals.nhs.uk/your-visit/patient-information-leaflets/reflex-neurally-mediated-syncope/), [technology](https://dictionary.cambridge.org/dictionary/essential-british-english/technology), [text](https://dictionary.cambridge.org/dictionary/english/text), [aggravating circumstances](https://www.law.cornell.edu/wex/aggravating_circumstances). |
| 303 | ES `arcada`, `arcada-vomito`, `arredrar`, `arrendar`, `arrepentida`; EN `cloak`, `compare`, `corn`, `country` | Se separan los dos homónimos de `arcada` y se simplifican ocho entradas activas. Se revisan definiciones, sinónimos y ejemplos. Se retiran etiquetas metalingüísticas de rutas y se alinean los ejemplos. No se excluyen entradas. Fuentes: [arcada](https://dle.rae.es/arcada), [arredrar](https://dle.rae.es/arredrar), [arrendar](https://dle.rae.es/arrendar), [arrepentida](https://dle.rae.es/arrepentido), [cloak](https://dictionary.cambridge.org/dictionary/english/cloak), [compare](https://dictionary.cambridge.org/dictionary/learner-english/compare), [corn](https://dictionary.cambridge.org/dictionary/english/corn), [country](https://dictionary.cambridge.org/dictionary/english/country). |
| 304 | ES `arritmia`, `asumir`, `atmosfera`, `atribucion`; EN `course`, `impeachment`, `mythology`, `navigate` | Se acortan y aclaran las definiciones; se comprueban sinónimos y ejemplos. Se conservan los sentidos activos. No se excluyen entradas. Fuentes: [arritmia](https://medlineplus.gov/spanish/arrhythmia.html), [asumir](https://dle.rae.es/asumir), [atmósfera](https://dle.rae.es/atm%C3%B3sfera), [atribución](https://dle.rae.es/atribuci%C3%B3n), [course](https://dictionary.cambridge.org/dictionary/english/course), [impeachment](https://www.usa.gov/impeachment), [mythology](https://dictionary.cambridge.org/dictionary/english/mythology), [navigate](https://dictionary.cambridge.org/dictionary/english/navigate). |
| 305 | ES `atusar`, `auditoria`, `autocensura`, `autocine`; EN `nursery`, `organ`, `past`, `pearl` | Se explican directamente sus sentidos con frases breves. Se simplifican las rutas y se alinean los ejemplos. Se conservan los sentidos activos. No se excluyen entradas. Fuentes: [atusar](https://dle.rae.es/atusar), [auditoría](https://dle.rae.es/auditor%C3%ADa), [autocensura](https://dle.rae.es/autocensura), [autocine](https://dle.rae.es/autocine), [nursery](https://dictionary.cambridge.org/dictionary/learner-english/nursery), [organ](https://dictionary.cambridge.org/dictionary/learner-english/organ), [past](https://dictionary.cambridge.org/dictionary/learner-english/past), [pearl](https://dictionary.cambridge.org/dictionary/english/pearl). |
| 306 | ES `azada`, `azadon`, `azotacalles`, `baldar`; EN `peg`, `pessimism`, `pimp`, `pin` | Se cambian definiciones largas por frases directas. Se simplifican rutas difíciles y se ajustan los ejemplos. Se mantiene `azotacalles` activo y se indica que es una palabra antigua e informal, como señala la RAE. No se excluyen entradas. Fuentes: [azada](https://dle.rae.es/azada), [azadón](https://dle.rae.es/azad%C3%B3n), [azotacalles](https://dle.rae.es/azotacalles), [baldar](https://dle.rae.es/baldar), [peg](https://dictionary.cambridge.org/dictionary/learner-english/peg), [pessimism](https://dictionary.cambridge.org/dictionary/english/pessimism), [pimp](https://dictionary.cambridge.org/dictionary/english/pimp), [pin](https://dictionary.cambridge.org/dictionary/learner-english/pin). |
| 307 | ES `baldosa`, `bandoneon`, `baqueta`, `barrena`; EN `relative`, `remedy`, `residence`, `rosacea` | Se acortan las definiciones y se usan ejemplos más concretos. Se retiran etiquetas o rutas técnicas y se mantienen las acepciones activas, incluida la herramienta antigua de limpieza de armas de `baqueta`. No se excluyen entradas. Fuentes: [baldosa](https://dle.rae.es/baldosa), [bandoneón](https://dle.rae.es/bandone%C3%B3n), [baqueta](https://dle.rae.es/baqueta), [barrena](https://dle.rae.es/barrena), [relative](https://dictionary.cambridge.org/dictionary/english/relative), [remedy](https://dictionary.cambridge.org/dictionary/learner-english/remedy), [residence](https://dictionary.cambridge.org/dictionary/english/residence), [rosacea](https://www.nhs.uk/conditions/rosacea/). |

| 308 | ES `bisexualidad`, `bonificacion`, `brazada`, `broncear`; EN `sadomasochism`, `sick`, `sniff`, `spark` | Se explican directamente los sentidos activos. Se revisan rutas y ejemplos en contexto, con palabras comunes y sin notas técnicas. No se excluyen entradas. Fuentes: [bisexualidad](https://dictionary.apa.org/bisexuality), [bonificación](https://dle.rae.es/bonificaci%C3%B3n), [brazada](https://dle.rae.es/brazada), [broncear](https://dle.rae.es/broncear), [sadomasochism](https://dictionary.cambridge.org/dictionary/english/sadomasochism), [sick](https://dictionary.cambridge.org/dictionary/english/sick), [sniff](https://dictionary.cambridge.org/dictionary/english/sniff), [spark](https://dictionary.cambridge.org/dictionary/english/spark). |
| 309 | ES `bucolico`, `burlete`, `bursatil`, `cachemir`; EN `stall`, `steroid`, `subject`, `swap` | Se sustituyen definiciones técnicas o con etiquetas por explicaciones directas, y se revisan sinónimos y ejemplos. Se conservan los sentidos activos; `cachemir` mantiene sus sentidos de tejido y lengua. No se excluyen entradas. Fuentes DLE: [bucólico](https://dle.rae.es/buc%C3%B3lico), [burlete](https://dle.rae.es/burlete), [bursátil](https://dle.rae.es/burs%C3%A1til), [cachemir](https://dle.rae.es/cachemir); Cambridge: [stall](https://dictionary.cambridge.org/dictionary/learner-english/stall), [subject](https://dictionary.cambridge.org/us/dictionary/learner-english/subject), [swap](https://dictionary.cambridge.org/dictionary/english/swap); NHS: [steroids](https://www.nhs.uk/medicines/steroids/). |
| 310 | ES `caladero`, `canamazo`, `canjear`, `canonazo`; EN `symmetry`, `take-off`, `tendinitis`, `test` | Se acortan las definiciones y se retiran etiquetas o palabras técnicas. Se revisan rutas y ejemplos. Se conservan los sentidos activos del runtime; no se añaden los sentidos regionales que no aparecen allí. No se excluyen entradas. Fuentes DLE: [caladero](https://dle.rae.es/caladero), [cañamazo](https://dle.rae.es/ca%C3%B1amazo), [canjear](https://dle.rae.es/canjear), [cañonazo](https://dle.rae.es/ca%C3%B1onazo); Cambridge: [symmetry](https://dictionary.cambridge.org/dictionary/english/symmetry), [take-off](https://dictionary.cambridge.org/dictionary/learner-english/take-off), [test](https://dictionary.cambridge.org/dictionary/english/test); NHS: [tendonitis](https://www.nhs.uk/conditions/tendonitis/). |
| 311 | ES `cantil`, `captcha`, `cauterizacion`, `censar`; EN `triplet`, `bother`, `century`, `challenge` | Se explican directamente los sentidos activos y se acortan las frases. Se corrige el ejemplo de `cantil`, que mezclaba un homónimo regional de serpiente; la entrada se mantiene activa. No se excluyen entradas. Fuentes DLE: [cantil](https://dle.rae.es/cantil), [cauterización](https://dle.rae.es/cauterizaci%C3%B3n), [censar](https://dle.rae.es/censar); Cloudflare: [CAPTCHA](https://www.cloudflare.com/learning/bots/how-captchas-work/); Cambridge: [triplet](https://dictionary.cambridge.org/dictionary/english/triplet), [bother](https://dictionary.cambridge.org/dictionary/english/bother), [century](https://dictionary.cambridge.org/dictionary/english/century), [challenge](https://dictionary.cambridge.org/dictionary/english/challenge). |
| 312 | ES `chirreo`, `chocador`, `chocolatera`, `ciberataque`; EN `chauvinism`, `chemist`, `circumscribe`, `citizenship` | Se acortan las definiciones y se aclaran los usos y ejemplos. En `ciberataque` se conserva que el ataque no necesita internet. No se excluyen entradas. Cambridge: [chauvinism](https://dictionary.cambridge.org/dictionary/english/chauvinism), [chemist](https://dictionary.cambridge.org/dictionary/english/chemist), [circumscribe](https://dictionary.cambridge.org/dictionary/english/circumscribe), [citizenship](https://dictionary.cambridge.org/dictionary/english/citizenship); Cloudflare: [cyberattack](https://www.cloudflare.com/learning/security/what-is-a-cyber-attack/); DLE: [chirreo](https://dle.rae.es/chirreo), [chocador](https://dle.rae.es/chocador), [chocolatera](https://dle.rae.es/chocolatera). |
| 313 | ES `colectivo-local`, `comparecencia`, `complot`, `consentimiento-informado`; EN `clan`, `climate`, `commit`, `compliance` | Se expresan directamente los sentidos activos con frases cortas. Se revisan las rutas y los ejemplos, incluido el uso figurado de `climate` y los sentidos legales o médicos cuando corresponde. No se excluyen entradas. «Conspiración» no se incorpora como ruta de `complot`: ya figura en la lista editorial local de voces rechazadas (`scripts/ingest/pipeline/filters/rejected-words-es.txt:12322`). DPEJ y [ley sobre consentimiento informado](https://dpej.rae.es/lema/consentimiento-informado/boe); Cambridge: [clan](https://dictionary.cambridge.org/dictionary/english/clan), [climate](https://dictionary.cambridge.org/dictionary/english/climate), [commit](https://dictionary.cambridge.org/dictionary/english/commit), [compliance](https://dictionary.cambridge.org/dictionary/english/compliance); DLE: [comparecencia](https://dle.rae.es/comparecencia), [complot](https://dle.rae.es/complot). |
| 314 | ES `contusion`, `convalecencia`, `convocatoria`, `crediticio`; EN `concrete-mixer`, `cool-down`, `counter`, `court-costs` | Se explican directamente los sentidos activos y se acortan las definiciones y ejemplos. «Moretón» no se añade como ruta para `contusion` porque ya figura en la lista editorial local de voces rechazadas (`scripts/ingest/pipeline/filters/rejected-words-es.txt:33499`). No se excluyen entradas. DLE: [contusión](https://dle.rae.es/contusi%C3%B3n), [convalecencia](https://dle.rae.es/convalecencia), [convocatoria](https://dle.rae.es/convocatoria), [crediticio](https://dle.rae.es/crediticio); Oxford: [concrete mixer](https://www.oxfordlearnersdictionaries.com/definition/english/concrete-mixer); Cambridge: [cool down](https://dictionary.cambridge.org/dictionary/english/cool-down), [counter](https://dictionary.cambridge.org/dictionary/english/counter), [court costs](https://dictionary.cambridge.org/dictionary/english/court-costs). |
| 315 | ES `culminar`, `cuter`, `decibelio`, `derogar`; EN `creole`, `dig`, `function`, `gambler` | Se explican directamente los sentidos activos y se acortan las definiciones y ejemplos. `gambler-2` y `gambler-3` siguen excluidas por duplicar sentidos y no se cuentan como activas. Se quita de `gambler` la frase sobre ofrecer juegos de azar: Cambridge y Oxford describen a quien apuesta y el uso figurado de quien asume riesgos. No se excluyen entradas nuevas. `decibel` no se añade como sinónimo: ya figura en la lista editorial de voces rechazadas. DLE: [culminar](https://dle.rae.es/culminar), [cúter](https://dle.rae.es/c%C3%BAter), [decibelio](https://dle.rae.es/decibelio); DPEJ: [derogar](https://dpej.rae.es/lema/derogar/boe); Cambridge: [creole](https://dictionary.cambridge.org/dictionary/english/creole), [dig](https://dictionary.cambridge.org/dictionary/english/dig), [function](https://dictionary.cambridge.org/dictionary/english/function), [gambler](https://dictionary.cambridge.org/dictionary/english/gambler); Oxford: [gambler](https://www.oxfordlearnersdictionaries.com/definition/english/gambler). |
| 316 | ES `desactualizado`, `desatender`, `desbancar`, `descentralizar`; EN `geography`, `hallucinate`, `induction`, `induction-2`, `inflect` | Se cambian definiciones largas por explicaciones directas y se revisan sinónimos y ejemplos. `induction` queda para la bienvenida formal; la formación laboral sigue en `induction-2`, que permanece activa. `induction-ceremony`, `induction-onboarding` e `inflect-*` siguen excluidas editorialmente y no se cuentan como activas. `orientation` no se añade como ruta para `induction-2`: figura en `rejected-words-en.txt:23717`; se usa `training for new employees`. No se excluyen entradas nuevas. DLE: [desactualizado](https://dle.rae.es/desactualizado), [desatender](https://dle.rae.es/desatender), [desbancar](https://dle.rae.es/desbancar), [descentralizar](https://dle.rae.es/descentralizar); Cambridge: [geography](https://dictionary.cambridge.org/dictionary/english/geography), [hallucinate](https://dictionary.cambridge.org/dictionary/english/hallucinate), [induction](https://dictionary.cambridge.org/dictionary/english/induction), [inflect](https://dictionary.cambridge.org/dictionary/english/inflect). |
| 317 | ES `descredito`, `desengano`, `desfase`, `desigualar`; EN `mortgage-spread`, `ostracism`, `party`, `pigeonhole` | Se acortan definiciones y se ajustan rutas y ejemplos a los sentidos activos. Las rutas `decepción` y `gathering` no se añaden porque aparecen en las listas locales de voces rechazadas (`rejected-words-es.txt:14042` y `rejected-words-en.txt:15564`). `mortgage-spread-2` y las variantes `party-*` citadas siguen excluidas editorialmente y no se cuentan como activas. No se excluyen entradas nuevas. DLE: [descrédito](https://dle.rae.es/descr%C3%A9dito), [desengaño](https://dle.rae.es/desenga%C3%B1o), [desfase](https://dle.rae.es/desfase), [desigualar](https://dle.rae.es/desigualar); CFPB: [términos hipotecarios](https://www.consumerfinance.gov/consumer-tools/mortgages/answers/key-terms/); Cambridge: [ostracism](https://dictionary.cambridge.org/dictionary/english/ostracism), [party](https://dictionary.cambridge.org/dictionary/english/party), [pigeonhole](https://dictionary.cambridge.org/dictionary/english/pigeonhole); Princeton: [ostracism in ancient Athens](https://press.princeton.edu/ideas/ridding-ourselves-of-a-demagogue-what-the-ancient-greeks-would-have-thought-of-impeachment). |
| 318 | ES `dimension`, `drogadiccion`, `egocentrismo`, `elipse`; EN `pillar`, `plasticity`, `region`, `remanent` | Se reescriben definiciones largas con frases cortas y palabras directas; se ajustan rutas y ejemplos en contexto. Se retiran sinónimos técnicos o imprecisos cuando no ayudan a entender la palabra. `Drogodependencia` se conserva como ruta de búsqueda útil para quien encuentre ese término clínico; la definición activa lo explica con palabras sencillas. `area` no se añade como ruta de `region` porque figura en `rejected-words-en.txt:2856`; el ejemplo usa la ruta activa `district`. Las fichas separadas `round2834-pillar-figurative`, `round2846-plasticity-art` y `round2846-plasticity-brain` siguen excluidas y no se cuentan como activas; los sentidos de pilar comunitario y plasticidad cerebral ya están integrados en sus fichas activas. No se excluyen entradas nuevas. DLE: [dimensión](https://dle.rae.es/dimensi%C3%B3n), [drogadicción](https://dle.rae.es/drogadicci%C3%B3n), [drogodependencia](https://dle.rae.es/drogodependencia), [egocentrismo](https://dle.rae.es/egocentrismo), [elipse](https://dle.rae.es/elipse); Cambridge: [pillar](https://dictionary.cambridge.org/dictionary/english/pillar), [plasticity](https://dictionary.cambridge.org/dictionary/english/plasticity), [region](https://dictionary.cambridge.org/dictionary/english/region); SEG: [remanent magnetism](https://wiki.seg.org/wiki/Dictionary:Remanent_magnetism). |
| 319 | ES `empalagar`, `endometriosis`, `enfoque-de-genero`, `eolito`; EN `remind`, `resonance`, `right`, `sacking` | Se aclaran siete definiciones con frases cortas y palabras directas; se ajustan sinónimos y ejemplos. `Eolito` se excluye por ser un término histórico y muy especializado, con evidencia de la controversia arqueológica en curso; no se cuenta entre las fichas activas. La ficha separada `empalagar-encharcar` y los sentidos `right-2`, `right-4`, `right-6`–`right-12` siguen excluidos; no se presentan como activos. DLE: [empalagar](https://dle.rae.es/empalagar), [eolito](https://dle.rae.es/eolito); NHS: [endometriosis](https://www.nhs.uk/conditions/endometriosis/); EIGE: [gender perspective](https://eige.europa.eu/publications-resources/thesaurus/terms/1257); Cambridge: [remind](https://dictionary.cambridge.org/dictionary/english/remind), [resonance](https://dictionary.cambridge.org/dictionary/english/resonance), [right](https://dictionary.cambridge.org/dictionary/english/right); Collins: [sacking](https://www.collinsdictionary.com/dictionary/english/sacking); investigación arqueológica: [Museum Anthropology](https://anthrosource.onlinelibrary.wiley.com/doi/10.1111/muan.12257), [Archaeometry (2025)](https://nora.nerc.ac.uk/id/eprint/538222/1/Archaeometry%20-%202025%20-%20Eren%20-%20What%20can%20lithics%20tell%20us%20about%20hominin%20technology%20s%20%20primordial%20soup%20%20%20An%20origin%20of%20stone.pdf#page=3). |
| 320 | ES `epidemiologia`, `escarcha`, `espaldilla`, `estatuto`; EN `sacred`, `saga`, `sales-commission`, `script` | Se reescriben ocho definiciones con palabras conocidas y frases cortas; se ajustan sinónimos y ejemplos. `espaldilla` activa nombra el hueso del hombro; el corte de carne `round2494-espaldilla-meat` sigue excluido. `sales-commission-2` continúa excluida por duplicación. `omóplato` y `paletilla` no se muestran como rutas activas; la primera es técnica y la segunda también nombra un corte de carne. DLE: [epidemiología](https://dle.rae.es/epidemiolog%C3%ADa), [escarcha](https://dle.rae.es/escarcha), [espaldilla](https://dle.rae.es/espaldilla), [estatuto](https://dle.rae.es/estatuto); CDC: [epidemiology](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson1/section1.html); Cambridge: [sacred](https://dictionary.cambridge.org/dictionary/english/sacred), [saga](https://dictionary.cambridge.org/dictionary/english/saga), [commission](https://dictionary.cambridge.org/dictionary/english/commission), [script](https://dictionary.cambridge.org/dictionary/english/script). |
| 321 | ES `flemon`, `giba`, `intersexual`, `labio-leporino`; EN `self-harm`, `self-medication`, `sequence`, `shear` | Se reescriben ocho definiciones y se ajustan sinónimos y ejemplos. Las fichas hermanas excluidas `intersexual` (EN), `sequence-2`, `shear-3` a `shear-7`, `shearing` y `shearing-2` siguen fuera del runtime y no se cuentan como activas. «Joroba» no es una ruta activa porque figura en la lista de palabras rechazadas. [MedlinePlus: absceso dental](https://medlineplus.gov/spanish/ency/article/001060.htm); [DLE: giba](https://dle.rae.es/giba); [ONU: personas intersex](https://www.ohchr.org/Documents/Publications/LivingFreeAndEqual_SP.pdf#page=18); [OMS: intersexual](https://www.who.int/DOCS/DEFAULT-SOURCE/REPRODUCTIVE-HEALTH/ISBN-978-92-3-300092-6.PDF#page=118); [NHS: fisura labial y palatina](https://www.nhs.uk/conditions/Cleft-lip-and-palate/); [NHS Wales: self-harm](https://111.wales.nhs.uk/Encyclopaedia/s/article/selfharm/); [OMS: self-medication](https://afro.who.int/sites/default/files/2026-11/Kenya%20National%20Guideline%20for%20Self-Care%20in%20Reproductive%20Health%202023.pdf#page=14); [Cambridge Learner’s: sequence](https://dictionary.cambridge.org/dictionary/learner-english/sequence); [Merriam-Webster: shear](https://www.merriam-webster.com/dictionary/shear). |
| 322 | ES `resiliencia`, `saneamiento`, `seguimiento`, `sindico`; EN `smallpox`, `social-services`, `spasm`, `star` | Se reescriben ocho definiciones y se ajustan sinónimos y ejemplos. Las fichas hermanas excluidas `smallpox-2`, `spasm-2`, `spasm-3`, `star-anise` y `star-apple` siguen fuera del runtime y no se cuentan como activas. [DLE: resiliencia](https://dle.rae.es/resiliencia); [DLE: saneamiento](https://dle.rae.es/saneamiento); [DLE: seguimiento](https://dle.rae.es/seguimiento); [DLE: síndico](https://dle.rae.es/s%C3%ADndico); [OMS: smallpox](https://www.who.int/health-topics/smallpox); [Surrey County Council: adult social care](https://adultsocialcareportal.surreycc.gov.uk/web/portal/pages/help/socialcare); [UCLH: muscle spasms](https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/managing-spasticity); [Collins: star](https://www.collinsdictionary.com/dictionary/english/star). |
| 323 | ES `sobrecalentamiento`, `solvencia`, `sonda`, `sujecion`; EN `sterilize`, `stir`, `study`, `suspicion` | Se reescriben ocho definiciones y se ajustan sinónimos y ejemplos. La ficha hermana excluida `stir-4` sigue fuera del runtime y no se cuenta como activa. «Fijación» y «restricción» no son rutas activas porque figuran en la lista de palabras rechazadas; se usan «mantener fijo» y «limitar el movimiento». [DLE: sobrecalentamiento](https://dle.rae.es/sobrecalentamiento); [DLE: solvencia](https://dle.rae.es/solvencia); [DLE: sonda](https://dle.rae.es/sonda); [DLE: sujeción](https://dle.rae.es/sujeci%C3%B3n); [MedlinePlus: sondas vesicales](https://www.medlineplus.gov/spanish/ency/article/003981.htm); [Cambridge Learner’s: sterilize](https://dictionary.cambridge.org/us/dictionary/learner-english/sterilize); [Cambridge Learner’s: stir](https://dictionary.cambridge.org/us/dictionary/learner-english/stir); [Cambridge Learner’s: study](https://dictionary.cambridge.org/dictionary/learner-english/study); [Cambridge Learner’s: suspicion](https://dictionary.cambridge.org/us/dictionary/learner-english/suspicion). |
| 324 | ES `tareas-del-hogar`, `terminos-y-condiciones`, `testimonio`, `trabajador-social`; EN `sustainable`, `sweep`, `syringe`, `theft` | Se aclaran ocho definiciones y se adaptan sus sinónimos y ejemplos. Se conservan todos los sentidos activos; se retiran rutas técnicas o menos claras con sus motivos registrados. [Fuente](https://dle.rae.es/quehacer); [Fuente](https://dle.rae.es/testimonio); [Fuente](https://cclaboral.edomex.gob.mx/sites/cclaboral.edomex.gob.mx/files/files/avisos/guias.pdf); [Fuente](https://www.cgtrabajosocial.es/gipuzkoa/profesion); [Cambridge Learner’s](https://dictionary.cambridge.org/dictionary/learner-english/sustainable); [Cambridge Learner’s](https://dictionary.cambridge.org/us/dictionary/learner-english/sweep); [Cambridge Learner’s](https://dictionary.cambridge.org/us/dictionary/learner-english/syringe); [Cambridge Learner’s](https://dictionary.cambridge.org/us/dictionary/learner-english/theft); [Fuente](https://www.collinsdictionary.com/dictionary/english/syringes); [Fuente](https://www.ahdictionary.com/word/search.html?q=SWEEP); [Fuente](https://www.law.cornell.edu/wex/theft). |
| 325 | ES `tuberculosis`, `abarquillar`, `acopio`, `adeudo`; EN `triptych`, `variable-rate-mortgage`, `affection`, `alabaster` | Se simplifican ocho definiciones y se revisan sus sinónimos y ejemplos. Se conservan los sentidos activos; se retiran rutas técnicas, figuradas o menos claras con su motivo documentado. [Fuente](https://www.who.int/es/news-room/fact-sheets/detail/tuberculosis); [Fuente](https://dle.rae.es/abarquillar); [Fuente](https://dle.rae.es/acopio); [Fuente](https://dle.rae.es/adeudo); [Cambridge Learner’s](https://dictionary.cambridge.org/us/dictionary/english/triptych); [Fuente](https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-fixed-rate-and-adjustable-rate-mortgage-arm-loan-en-100/); [Fuente](https://www.oed.com/dictionary/affection_n1); [Cambridge Learner’s](https://dictionary.cambridge.org/dictionary/english/alabaster); [Fuente](https://www.collinsdictionary.com/dictionary/english/alabaster). |
| 326 | ES `alergeno-alimentario`, `alienar`, `almojaya`, `alofono`; EN `cenozoic`, `chargeback`, `circumflex`, `clutch` | Se simplifican ocho definiciones y se revisan sus sinónimos y ejemplos. Se conservan las acepciones activas y se documentan las rutas técnicas o menos claras que se retiran. [Fuente](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies); [Fuente](https://dle.rae.es/alienar); [Fuente](https://dle.rae.es/alienaci%C3%B3n); [Fuente](https://dle.rae.es/almojaya); [Fuente](https://dle.rae.es/al%C3%B3fono); [Fuente](https://www.usgs.gov/youth-and-education-in-science/cenozoic); [Fuente](https://www.bankomb.org.nz/guides-and-cases/quick-guides/cards/chargebacks); [Fuente](https://www.oxfordlearnersdictionaries.com/definition/english/circumflex); [Cambridge Learner’s](https://dictionary.cambridge.org/us/dictionary/english/clutch?topic=having-in-your-hands); [Fuente](https://www.oxfordlearnersdictionaries.com/us/definition/english/clutch_2). |
| 327 | ES `alpechin`, `alucinacion`, `alzheimer`, `amnistiar`; EN `colony`, `compensate`, `competition`, `conservative-treatment` | Se aclaran ocho definiciones y se revisan sus sinónimos y ejemplos. Se retiran rutas incorrectas o poco claras, con motivo registrado. [ASALE](https://temporalweb.asale.org/diccionario-estudiante/alpech%2525C3%2525ADn); [Universidad de Jaén](https://olivaterm.ujaen.es/es/palabra/76/alpech%C3%ADn); [MedlinePlus](https://medlineplus.gov/ency/article/003258.htm); [OMS](https://www.who.int/news-room/fact-sheets/detail/dementia); [BOE](https://www.boe.es/buscar/act.php?id=BOE-A-1977-24937); [BOE](https://www.boe.es/legislacion/derechos_fundamentales.php?id_articulo=24.1&id_concepto=607&tipo=TC); [Cambridge](https://dictionary.cambridge.org/dictionary/english/colony); [Cambridge](https://dictionary.cambridge.org/dictionary/english/compensate); [Cambridge](https://dictionary.cambridge.org/dictionary/english/competition); [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/contest); [Cambridge](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/489F161559870C4C3BCD0EEF2728BF74/S0022215124000252a.pdf/div-class-title-rhinitis-medicamentosa-comparing-two-treatment-strategies-a-retrospective-analysis-div.pdf). |
| 328 | ES `amortizacion`, `anoso`, `anteproyecto`, `anticlerical`; EN `consultant`, `cosmology`, `dope`, `gender` | Se aclaran ocho definiciones y se revisan sus sinónimos y ejemplos. Se conserva el alcance de cada ficha activa. [Banco de España](https://www.bde.es/f/webbde/Secciones/Publicaciones/Folletos/Guia%20de%20acceso%20al%20prestamo%20hipotecario/folletoGuiaHipotecaria_BDE_02.pdf); [RAE](https://dle.rae.es/a%C3%B1oso); [RAE](https://dle.rae.es/anteproyecto); [ASALE](https://temporalweb.asale.org/diccionario-estudiante/anticlerical); [Cambridge](https://dictionary.cambridge.org/dictionary/english/consultant); [Cambridge](https://dictionary.cambridge.org/dictionary/english/cosmology?topic=the-earth-and-outer-space-general-words); [Dictionary.com](https://www.dictionary.com/browse/dope); [Cambridge](https://dictionary.cambridge.org/dictionary/english/gender); [OMS](https://www.who.int/europe/health-topics/gender). |
| 329 | ES `antioxidante`, `antologia`, `apoteosis`, `aritmetico`; EN `infectious`, `jane-doe`, `militia`, `money-box` | Se revisan ocho definiciones, sinónimos y ejemplos. Se conservan sus sentidos activos y se retiran rutas técnicas, confusas o metalingüísticas. Fuentes: DLE y Cambridge; Collins para Jane Doe. |
| 330 | ES `atolladero`, `atolon`, `atomo`, `auditar`; EN `navigation`, `net`, `novice`, `odyssey` | Se aclaran ocho definiciones y se revisan sinónimos y ejemplos. Se conservan los sentidos activos y se documentan las rutas retiradas. [DLE](https://dle.rae.es/atolladero); [DLE](https://dle.rae.es/atol%C3%B3n); [DLE](https://dle.rae.es/%C3%A1tomo); [DLE](https://dle.rae.es/auditar); [Cambridge](https://dictionary.cambridge.org/dictionary/english/navigation); [Cambridge](https://dictionary.cambridge.org/dictionary/english/net); [Cambridge](https://dictionary.cambridge.org/dictionary/english/novice); [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/odyssey). |
| 331 | ES `autodeterminacion`, `autoescuela`, `avaricia`, `avio`; EN `orient`, `orthodox`, `passive`, `picketing` | Se aclaran ocho definiciones y se revisan sinónimos y ejemplos. Se conservan los sentidos activos y se documentan las rutas retiradas. [DLE](https://dle.rae.es/autodeterminaci%C3%B3n); [DLE](https://dle.rae.es/autoescuela); [DLE](https://dle.rae.es/avaricia); [DLE](https://dle.rae.es/av%C3%ADo); [Oxford Learner’s Dictionaries](https://www.oxfordlearnersdictionaries.com/definition/english/orient); [Cambridge](https://dictionary.cambridge.org/dictionary/english/orthodox); [Cambridge](https://dictionary.cambridge.org/dictionary/english/passive); [Cambridge](https://dictionary.cambridge.org/dictionary/english/picketing). |
| 332 | ES `ayunar`, `bancarrota`, `becar`, `biotecnologia`; EN `pillow`, `pleasantness`, `read`, `relegate` | Se aclaran ocho definiciones y se revisan sinónimos y ejemplos. Se conservan los sentidos activos y se documentan las rutas retiradas. [DLE](https://dle.rae.es/ayunar); [DLE](https://dle.rae.es/bancarrota); [DLE](https://dle.rae.es/becar); [DLE](https://dle.rae.es/biotecnolog%C3%ADa); [Cambridge](https://dictionary.cambridge.org/dictionary/english/pillow); [Cambridge](https://dictionary.cambridge.org/dictionary/english/pleasantness); [Cambridge](https://dictionary.cambridge.org/dictionary/english/read); [Cambridge](https://dictionary.cambridge.org/dictionary/english/relegate). |
| 333 | ES `botulismo`, `brusquedad`, `bulla`, `buscavida`; EN `remain`, `remember`, `rent-increase`, `resurrection` | Se acortan ocho definiciones y se comprueban sentidos, sinónimos y ejemplos. Se conservan las acepciones activas. Se retiran dos rutas imprecisas y se añade una ruta más clara. «Trabajador» no se añade porque figura en la lista local de palabras rechazadas. Evidencia: `apply-language-batch333.cjs`, `repair-language-batch333.cjs` y `verify-language-batch333.cjs`. [DLE](https://dle.rae.es/botulismo); [CDC](https://www.cdc.gov/botulism/about/index.html); [DLE](https://dle.rae.es/brusquedad); [DLE](https://dle.rae.es/bulla); [DLE](https://dle.rae.es/buscavidas); [Cambridge](https://dictionary.cambridge.org/dictionary/english/remain); [Cambridge](https://dictionary.cambridge.org/dictionary/english/remember); [GOV.UK](https://www.gov.uk/government/publications/how-to-rent/how-to-rent-the-checklist-for-renting-in-england); [Cambridge](https://dictionary.cambridge.org/dictionary/english/resurrection). |
| 334 | ES `cabildeo`, `capital-pendiente-del-prestamo`, `captador`, `carantona`; EN `sarcasm`, `seduce`, `shelf`, `shorthand-3` | Se reescriben ocho definiciones y se ajustan rutas y ejemplos. Se conservan los sentidos activos. Se retiran rutas técnicas, dudosas o menos claras; cada cambio queda documentado con motivo y fuente. Evidencia: `apply-language-batch334.cjs`, `repair-language-batch334.cjs` y `verify-language-batch334.cjs`. [DLE](https://dle.rae.es/cabildeo); [DLE](https://dle.rae.es/cabildear); [Banco de España](https://www.bde.es/f/webbde/Secciones/Publicaciones/PublicacionesAnuales/MemoriaServicioReclamaciones/13/4.CRITERIOS.PDF#page=95); [DLE](https://dle.rae.es/captador); [DLE](https://dle.rae.es/captar); [DLE](https://dle.rae.es/caranto%C3%B1a); [Cambridge](https://dictionary.cambridge.org/dictionary/learner-english/sarcasm); [Cambridge](https://dictionary.cambridge.org/dictionary/learner-english/seduce); [Cambridge](https://dictionary.cambridge.org/dictionary/english/shelf); [Cambridge](https://dictionary.cambridge.org/dictionary/english/ledge); [Wiktionary](https://en.wiktionary.org/wiki/shorthand); [Dictionary.com](https://www.dictionary.com/browse/shorthand). |
| 335 | ES `caratula`, `careo`, `cariz`, `cascada`; EN `specialist`, `split`, `squat`, `stateless` | Se acortan ocho definiciones y se revisan sus sinónimos y ejemplos. Se retiran rutas difíciles o que no sirven para todos los sentidos; el motivo y la fuente quedan en la auditoría. Runtime verificado en `sinonimia-v6549`. Evidencia: `apply-language-batch335.cjs`, `repair-language-batch335.cjs`, `verify-language-batch335.cjs` y ledger. [Diccionario del estudiante, RAE](https://temporalweb.asale.org/diccionario-estudiante/car%C3%A1tula); [FundéuRAE](https://www.fundeu.es/consulta/cariz/); [Cambridge, specialist](https://dictionary.cambridge.org/dictionary/english/specialist); [Cambridge, split](https://dictionary.cambridge.org/dictionary/learner-english/split); [Cambridge, squat](https://dictionary.cambridge.org/us/dictionary/learner-english/squat); [Cambridge, stateless](https://dictionary.cambridge.org/dictionary/english/stateless). |
| 336 | ES `cascanueces`, `caterva`, `celiaco`, `cerciorar`; EN `stereotype`, `strand`, `subdue`, `subjective` | Se simplifican ocho definiciones y se revisan rutas y ejemplos en contexto. Se retiran expresiones difíciles o que no sirven como sinónimos; cada motivo y su evidencia quedan registrados. Runtime verificado en `sinonimia-v6550`. Evidencia: `apply-language-batch336.cjs`, `verify-language-batch336.cjs` y ledger. [DLE: cascanueces](https://dle.rae.es/cascanueces); [DLE: caterva](https://dle.rae.es/caterva); [DLE: celíaco](https://dle.rae.es/cel%C3%ADaco); [Protocolo de enfermedad celíaca, Sanidad](https://redets.sanidad.gob.es/documentos/847_SESCS_2017_Protocolo_Enf_Celiaca.pdf); [Diccionario del estudiante: cerciorarse](https://temporalweb.asale.org/diccionario-estudiante/cerciorarse); [Cambridge: stereotype](https://dictionary.cambridge.org/us/dictionary/learner-english/stereotype); [Cambridge: strand](https://dictionary.cambridge.org/dictionary/english/strand); [Collins: subdue](https://www.collinsdictionary.com/dictionary/english/subdue); [Cambridge: subjective](https://dictionary.cambridge.org/dictionary/english/subjective). |
| 337 | ES `cervicalgia`, `chincheta`, `cisma`, `consular`; EN `survivor`, `tail`, `texture`, `theism` | Se simplifican ocho definiciones y se revisan rutas y ejemplos en contexto. Se retiran expresiones técnicas, ambiguas o demasiado específicas, con motivos y evidencia documentados. Runtime verificado en `sinonimia-v6551`. Evidencia: `apply-language-batch337.cjs`, `verify-language-batch337.cjs` y ledger. [Protocolo de cervicalgia, Red Salud Armenia](https://www.redsaludarmenia.gov.co/v2/files/M-GH-P-042%20Protocolo%20Manejo%20de%20la%20Cervicalgia.pdf); [DLE: chincheta](https://dle.rae.es/chincheta); [DLE: cisma](https://dle.rae.es/cisma); [DLE: consular](https://dle.rae.es/consular); [Cambridge: survivor](https://dictionary.cambridge.org/dictionary/english/survivor); [Cambridge: tail](https://dictionary.cambridge.org/dictionary/english/tail); [Cambridge: texture](https://dictionary.cambridge.org/us/dictionary/english/texture); [Cambridge: theism](https://dictionary.cambridge.org/us/dictionary/english/theism). |
| 338 | ES `contratista`, `controlador`, `coronavirus`, `corte-de-suministro`; EN `vice-president`, `card`, `caricature`, `castrate` | Se acortan ocho definiciones, se aclaran los ejemplos y se ajustan rutas que eran demasiado específicas, poco naturales o de sentido distinto. Se documentan motivos y fuentes en el ledger. Runtime verificado en `sinonimia-v6552`. Evidencia: `apply-language-batch338.cjs`, `verify-language-batch338.cjs` y ledger. [DEM: contratista](https://dem.colmex.mx/ver/contratista); [Microsoft: controlador](https://learn.microsoft.com/es-es/windows-hardware/drivers/gettingstarted/what-is-a-driver-); [OPS/OMS: coronavirus](https://www.paho.org/es/temas/coronavirus?page=1); [CNMC: cortes de suministro](https://www.cnmc.es/ambitos-de-actuacion/energia); [Cambridge: vice-president](https://dictionary.cambridge.org/dictionary/learner-english/vice-president); [Cambridge: card](https://dictionary.cambridge.org/dictionary/english/card); [Cambridge: caricature](https://dictionary.cambridge.org/us/dictionary/learner-english/caricature); [Cambridge: castrate](https://dictionary.cambridge.org/dictionary/learner-english/castrate). |
| 339 | ES `cualificacion`, `curso-de-formacion`, `curso-de-primeros-auxilios`, `daltonismo`; EN `cement-mixer`, `chimeric`, `circulate`, `city-hall` | Se acortan ocho definiciones y se revisan ejemplos y sinónimos. Se sustituyen términos técnicos, redundantes o poco frecuentes por alternativas más claras, con motivos y evidencia documentados. Runtime verificado en `sinonimia-v6553`. Evidencia: `apply-language-batch339.cjs`, `verify-language-batch339.cjs` y ledger. [OIT/UNESCO: cualificación](https://connect.unevoc.unesco.org/home/%2BTVETipedia%2BGlossary/lang%3Dsp/show%3Dterm/lang%3Dsp/term%3DCualificaci%C3%B3n); [Cruz Roja: primeros auxilios](https://www2.cruzroja.es/-/primeros-auxilios-basicos); [NHS: visión de color](https://www.nhs.uk/conditions/colour-vision-deficiency/); [Cambridge: cement mixer](https://dictionary.cambridge.org/dictionary/english/cement-mixer); [Cambridge: chimeric](https://dictionary.cambridge.org/dictionary/english/chimeric); [Cambridge: circulate](https://dictionary.cambridge.org/us/dictionary/learner-english/circulate); [Cambridge: city hall](https://dictionary.cambridge.org/us/dictionary/english/city-hall?topic=public-buildings). |
| 340 | ES `damero`, `decilitro`, `deforestar`, `defraudador`; EN `civil-service`, `clandestine`, `coeliac-disease`, `connectivity` | Se reescriben ocho definiciones en frases breves y se revisan ejemplos y sinónimos. Se retiran rutas técnicas, confusas o redundantes con sus motivos y fuentes. Runtime verificado en `sinonimia-v6554`. Evidencia: `apply-language-batch340.cjs`, `repair-language-batch340.cjs`, `verify-language-batch340.cjs` y ledger. [DLE: damero](https://dle.rae.es/damero); [DLE: decilitro](https://dle.rae.es/decilitro); [DLE: deforestar](https://dle.rae.es/deforestar); [DLE: defraudador](https://dle.rae.es/defraudador); [Cambridge: civil service](https://dictionary.cambridge.org/dictionary/english/civil-service); [Cambridge: clandestine](https://dictionary.cambridge.org/dictionary/english/clandestine); [NHS: coeliac disease](https://www.nhs.uk/conditions/coeliac-disease/); [NIDDK: celiac disease](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/definition-facts); [Cambridge: connectivity](https://dictionary.cambridge.org/dictionary/english/connectivity). |
| 341 | ES `dejadez`, `demostrador`, `denominacion-de-origen`, `depreciacion`; EN `consideration`, `consist`, `contamination`, `continental` | Se reescriben ocho definiciones y se aclaran las rutas y ejemplos. Se conservan los sentidos usuales y se documentan rutas difíciles o imprecisas con evidencia. Runtime verificado en `sinonimia-v6555`. Evidencia: `apply-language-batch341.cjs`, `repair-language-batch341.cjs`, `verify-language-batch341.cjs` y ledger. [DLE: dejadez](https://dle.rae.es/dejadez); [DLE: demostrador](https://dle.rae.es/demostrador); [DLE: denominación de origen](https://dle.rae.es/denominaci%C3%B3n); [DLE: depreciación](https://dle.rae.es/depreciaci%C3%B3n); [Cambridge: consideration](https://dictionary.cambridge.org/us/dictionary/english/consideration); [Cambridge: consist](https://dictionary.cambridge.org/us/grammar/british-grammar/consist); [Cambridge: contamination](https://dictionary.cambridge.org/dictionary/english/contamination); [Cambridge: continental](https://dictionary.cambridge.org/dictionary/english/continental?topic=small-and-large-land-masses); [IFRS: IAS 16](https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-16-property-plant-and-equipment.pdf?bypass=on); [European Commission: protected origin names](https://agriculture.ec.europa.eu/farming/geographical-indications-and-quality-schemes/geographical-indications-food-and-drink_en). |
| 342 | ES `dermatologia`, `desamor`, `desanimar`, `descolocar`; EN `court-summons`, `crock`, `enrolment`, `fuck-with` | Se explican directamente los sentidos y se alinean sinónimos y ejemplos. Se conservan las variantes y marcas de uso útiles; se documentan rutas erróneas o difíciles. No se excluyen entradas. Runtime regenerado y verificado. Evidencia: `apply-language-batch342.cjs`, `repair-language-batch342.cjs`, `verify-language-batch342.cjs` y ledger. [DLE: dermatología](https://dle.rae.es/dermatolog%C3%ADa); [DLE: desamor](https://dle.rae.es/desamor); [DLE: desanimar](https://dle.rae.es/desanimar); [DLE: descolocar](https://dle.rae.es/descolocar); [Collins: crock](https://www.collinsdictionary.com/dictionary/english/crock); [Cambridge: enrolment](https://dictionary.cambridge.org/dictionary/english/enrolment?topic=joining-and-leaving-groups-and-organizations); [Oxford: fuck with](https://www.oxfordlearnersdictionaries.com/definition/english/fuck-with); [New York Senate: summons](https://www.nysenate.gov/legislation/laws/CPL/130.10). |
| 343 | ES `descomponer`, `desenfocar`, `desenfoque`, `desfallecer`; EN `gay`, `inertia`, `inflame`, `infuse` | Se acortan ocho definiciones y se revisan sinónimos y ejemplos en contexto. Se documentan las rutas retiradas y se distinguen diez fichas de sentido ya excluidas; no se reactivan ni se añaden exclusiones de fichas activas. Runtime verificado en `sinonimia-v6557`. Evidencia: `apply-language-batch343.cjs`, `verify-language-batch343.cjs` y ledger. [DLE: descomponer](https://dle.rae.es/descomponer); [DLE: desenfocar](https://dle.rae.es/desenfocar); [DLE: desenfoque](https://dle.rae.es/desenfoque); [DLE: desfallecer](https://dle.rae.es/desfallecer); [Cambridge: gay](https://dictionary.cambridge.org/dictionary/english/gay); [GLAAD: términos LGBTQ](https://glaad.org/reference/terms/); [Cambridge: inertia](https://dictionary.cambridge.org/dictionary/english/inertia); [Cambridge: inflame](https://dictionary.cambridge.org/dictionary/english/inflame); [Cambridge: infuse](https://dictionary.cambridge.org/dictionary/english/infuse). |
| 344 | ES `desgajar`, `desinversion`, `desmoronar`, `desnucar`; EN `inheritor`, `inject`, `miscarry`, `modernize` | Se simplifican ocho definiciones y se ajustan rutas y ejemplos en contexto. Se distinguen las tres fichas derivadas ya excluidas de `inject`; no se añaden exclusiones nuevas. Runtime verificado en `sinonimia-v6558`. Evidencia: `apply-language-batch344.cjs`, `verify-language-batch344.cjs` y ledger. [DLE: desgajar](https://dle.rae.es/desgajar); [DLE: desinversión](https://dle.rae.es/desinversi%C3%B3n); [Diccionario del estudiante: desinvertir](https://temporalweb.asale.org/diccionario-estudiante/desinvertir); [DLE: desmoronar](https://dle.rae.es/desmoronar); [DLE: desnucar](https://dle.rae.es/desnucar); [Cambridge: inheritor](https://dictionary.cambridge.org/dictionary/english/inheritor?topic=inheriting-and-bequeathing); [Cambridge: inject](https://dictionary.cambridge.org/dictionary/english/inject); [Cambridge: miscarry](https://dictionary.cambridge.org/dictionary/english/miscarry); [NHS: miscarriage](https://www.nhs.uk/conditions/miscarriage/); [Cambridge: modernize](https://dictionary.cambridge.org/dictionary/english/modernize). |
| 345 | ES `diligencia-debida`, `discapacidad-intelectual`, `discapacitar`, `disidente`; EN `monopolize`, `mortarboard`, `mysticism`, `myth` | Se reescriben definiciones con palabras directas y se revisan ejemplos y sinónimos. Se identifican como previas las fichas excluidas de albañilería, vaguedad y creencia falsa; no se añaden exclusiones completas. Build `sinonimia-v6559` y verificación focal aprobados (11.998 fichas ES, 13.969 EN). Evidencia: `apply-language-batch345.cjs`, `verify-language-batch345.cjs` y ledger. Fuentes: [DPEJ: diligencia debida](https://dpej.rae.es/lema/diligencia-debida), [EIGE: diligencia debida](https://eige.europa.eu/publications-resources/thesaurus/terms/1236?language_content_entity=es), [DLE: discapacitar](https://dle.rae.es/discapacitar), [DLE: disidente](https://dle.rae.es/disidente), [AAIDD: intellectual disability](https://www.aaidd.org/intellectual-disability/definition), [Cambridge: monopolize](https://dictionary.cambridge.org/dictionary/english/monopolize), [Cambridge: mortarboard](https://dictionary.cambridge.org/dictionary/english/mortarboard), [Cambridge: mysticism](https://dictionary.cambridge.org/dictionary/english/mysticism), [Cambridge: myth](https://dictionary.cambridge.org/dictionary/english/myth). |
| 346 | ES `dragado`, `ducha-de-emergencia`, `eccehomo`, `ego`; EN `negotiate`, `order`, `organization`, `over` | Se simplifican siete fichas activas y se aclaran sus ejemplos y sinónimos. Se quitan de las definiciones las acepciones ya excluidas. Se excluye el lema completo `over` porque su ficha solo reúne esas acepciones gramaticales. Build `sinonimia-v6560` y verificación focal aprobados (11.998 fichas ES, 13.968 EN). Evidencia: `apply-language-batch346.cjs`, `verify-language-batch346.cjs` y ledger. Evidencia: `apply-language-batch346.cjs`, `verify-language-batch346.cjs` y ledger. Fuentes: [DLE: dragado](https://dle.rae.es/dragado), [OSHA: emergency showers](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.151), [DLE: eccehomo](https://dle.rae.es/eccehomo), [DLE: ego](https://dle.rae.es/ego), [Cambridge: negotiate](https://dictionary.cambridge.org/dictionary/english/negotiate), [Cambridge: order](https://dictionary.cambridge.org/dictionary/english/order), [Cambridge: organization](https://dictionary.cambridge.org/dictionary/english/organization), [Cambridge: over](https://dictionary.cambridge.org/dictionary/english/over). |
| 347 | ES `electroiman`, `empastar`, `empenar`, `encargar`; EN `pictograph`, `piggy-back`, `plank`, `plate` | Se aclaran ocho fichas activas y se revisan sus rutas y ejemplos. «Rellenar» y «encomendar» no se muestran como sinónimos activos: el primero está excluido como lema y el segundo se conserva como alias de búsqueda. En *plank*, se omite «board», lema excluido por tener una glosa corrupta; «piece of wood» explica ese sentido. Se mantiene la acepción de «encargar» que pide una tarea; no se reintroduce `encargar-pedido`. Se respetan las fichas duplicadas ya excluidas. No se añaden exclusiones completas. Runtime regenerado y verificado en `sinonimia-v6564`. Evidencia: `apply-language-batch347.cjs`, `repair-language-batch347-empastar.cjs`, `verify-language-batch347.cjs`, configuración de alias de búsqueda, capa de rebase y ledger. Fuentes: [DLE: electroimán](https://dle.rae.es/electroim%C3%A1n), [DLE: empastar](https://dle.rae.es/empastar), [DLE: empeñar](https://dle.rae.es/empe%C3%B1ar), [DLE: encargar](https://dle.rae.es/encargar), [Cambridge: pictogram](https://dictionary.cambridge.org/dictionary/english/pictogram), [Cambridge: piggyback](https://dictionary.cambridge.org/dictionary/english/piggyback), [Cambridge: plank](https://dictionary.cambridge.org/dictionary/english/plank), [Cambridge: plate](https://dictionary.cambridge.org/dictionary/english/plate). |
| 348 | ES `epidemia`, `equinoccial`, `etnografia`, `extroversion`; EN `regret`, `repossess`, `responsibility`, `reward` | Se reescriben ocho definiciones largas y se revisan sus ejemplos y rutas. Se explican directamente el momento equinoccial y la extroversión; en inglés se separan sentidos sin etiquetas como «Noun:». Se retiran expresiones largas o abstractas. «Blame» no se muestra como ruta activa porque su lema está excluido editorialmente; no se añaden exclusiones completas. Runtime regenerado y verificado en `sinonimia-v6565`. Evidencia: `apply-language-batch348.cjs`, `repair-language-batch348-responsibility.cjs`, `verify-language-batch348.cjs` y ledger. Fuentes: [DLE: epidemia](https://dle.rae.es/epidemia), [DLE: equinoccial](https://dle.rae.es/equinoccial), [DLE: etnografía](https://dle.rae.es/etnograf%C3%ADa), [DLE: extroversión](https://dle.rae.es/extroversi%C3%B3n), [Cambridge: regret](https://dictionary.cambridge.org/dictionary/english/regret), [Cambridge Learner’s: repossess](https://dictionary.cambridge.org/dictionary/learner-english/repossess), [Cambridge: responsibility](https://dictionary.cambridge.org/dictionary/english/responsibility), [Cambridge: reward](https://dictionary.cambridge.org/dictionary/english/reward). |
| 350 | ES `mnemotecnico`, `restablecer-contrasena`, `revocar`, `round2467-escoliosis`; EN `sanctuary`, `scab`, `scrape`, `shave` | Se reescriben ocho definiciones para explicar directamente cada palabra, con frases breves. Se revisan rutas y ejemplos en contexto. No se añaden exclusiones completas; `scab-3`, `strikebreaker` y `shave-2` ya estaban excluidas editorialmente. «Nemotécnico» se conserva como alias de búsqueda, no como sinónimo. Se retiran rutas técnicas, ambiguas o menos claras y se documenta cada motivo. Runtime regenerado y verificado en `sinonimia-v6567`. Evidencia: `apply-language-batch350.cjs`, `verify-language-batch350.cjs` y ledger. Fuentes: [DLE: mnemotécnico](https://dle.rae.es/mnemot%C3%A9cnico), [DLE: restablecer](https://dle.rae.es/restablecer), [DLE: revocar](https://dle.rae.es/revocar), [DLE: escoliosis](https://dle.rae.es/escoliosis), [Cambridge: sanctuary](https://dictionary.cambridge.org/dictionary/english/sanctuary), [Collins: scab](https://www.collinsdictionary.com/dictionary/english/scab), [Cambridge: scrape](https://dictionary.cambridge.org/dictionary/english/scrape), [Cambridge: shave](https://dictionary.cambridge.org/dictionary/english/shave). |
| 349 | ES `fortepiano`, `funeraria`, `glucemia`, `introducir`; EN `ringworm`, `rope`, `sabbatical`, `saddle` | Se acortan ocho definiciones y se aclaran rutas y ejemplos. En los verbos ingleses *rope* y *saddle* se separan los sentidos en frases breves. Se retiran términos técnicos, etiquetas y rutas demasiado amplias. No se añaden exclusiones completas. Runtime regenerado y verificado en `sinonimia-v6566`. Evidencia: `apply-language-batch349.cjs`, `repair-language-batch349-introducir.cjs`, `verify-language-batch349.cjs` y ledger. Fuentes: [DLE: fortepiano](https://dle.rae.es/fortepiano), [Collins: fortepiano](https://www.collinsdictionary.com/dictionary/english/fortepiano), [DLE: funeraria](https://dle.rae.es/funerario), [DLE: glucemia](https://dle.rae.es/glucemia), [DLE: introducir](https://dle.rae.es/introducir), [Cambridge: ringworm](https://dictionary.cambridge.org/dictionary/english/ringworm), [Cambridge Learner’s: rope](https://dictionary.cambridge.org/dictionary/learner-english/rope), [Cambridge: sabbatical](https://dictionary.cambridge.org/dictionary/english/sabbatical), [Cambridge: saddle](https://dictionary.cambridge.org/dictionary/english/saddle). |
## Lote 1

| Idioma | ID | Decisión |
|---|---|---|
| ES | `albogue` | Simplificada la descripción de los dos sentidos y ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/albogue) |
| ES | `marjoleto` | Sustituida la descripción botánica extensa por una explicación breve; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/marjoleto) |
| ES | `oliva` | Retirada la explicación botánica innecesaria; conservado el sentido de «aceituna» y actualizado el ejemplo. [DLE](https://dle.rae.es/oliva) |
| ES | `rosmaro` | Sustituida la descripción zoológica por una explicación breve; actualizado el ejemplo. [DLE](https://dle.rae.es/rosmaro) |
| EN | `giantess-2` | Excluida: la definición activa describía un girasol, y el lema duplica una forma femenina transparente ya excluida. Evidencia: [Collins](https://www.collinsdictionary.com/dictionary/english/giantess). |
| ES | `resuave` | Simplificada la definición a «Muy suave» y corregida la capa editorial que restauraba el texto anterior. |
| ES | `tocar-la-pampana` | Simplificada la definición y sustituido el ejemplo metalingüístico por una situación concreta. |

La entrada `round2497-a-esparragar-idiom` no forma parte del runtime: ya está excluida editorialmente por usar un lema incompleto. El DLE registra la locución completa «anda a esparragar» (también «vete a esparragar»). Si se reincorpora, una definición fácil sería «Forma de decirle a alguien, con enfado, que se vaya». No se cuenta como una entrada activa revisada. [DLE](https://dle.rae.es/esparragar)

## Lote 2

| Idioma | ID | Decisión |
|---|---|---|
| ES | `apero` | Agrupados en dos frases los sentidos de herramientas y animales de trabajo. [DLE](https://dle.rae.es/apero) |
| ES | `cojinete` | Reducidas las explicaciones técnicas; se conservan el apoyo de ejes y la sujeción de raíles o cilindros. [DLE](https://dle.rae.es/cojinete) |
| ES | `cordoncillo` | Simplificados los sentidos de tela, bordado y monedas; actualizado el ejemplo. [DLE](https://dle.rae.es/cordoncillo) |

## Lote 3

| Idioma | ID | Decisión |
|---|---|---|
| ES | `vasectomia` | Sustituida la explicación clínica por una descripción directa; conservados el carácter permanente y la comprobación mediante análisis. El sinónimo y los dos ejemplos usan ahora una expresión más sencilla. [MedlinePlus](https://medlineplus.gov/spanish/vasectomy.html) |
| ES | `anestesiologo` | Explicada su función con palabras cotidianas y separada la vigilancia durante la operación en una segunda frase. Simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/anestesiólogo), [MedlinePlus](https://medlineplus.gov/spanish/anesthesia.html) |

## Lote 4

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cambiazo` | Retirada la explicación metalingüística «en la locución coloquial». Definición, sinónimo y ejemplo ahora explican directamente el cambio hecho para engañar. [DLE](https://dle.rae.es/cambiazo) |

## Lote 5

| Idioma | ID | Decisión |
|---|---|---|
| ES | `bufido` | Explicados directamente sus dos sentidos y cambiado el ejemplo confuso por una respuesta de enfado; simplificados los sinónimos. [DLE](https://dle.rae.es/bufido) |
| ES | `calabazazo` | Conservados los dos sentidos con frases breves; corregido el sinónimo que no coincidía con el ejemplo. [DLE](https://dle.rae.es/calabazazo) |
| ES | `cafelito` | Excluida: forma transparente y común de «café»; la ficha solo repetía «café» o «taza de café». [DLE](https://dle.rae.es/cafelito) |

## Lote 6

| Idioma | ID | Decisión |
|---|---|---|
| ES | `campante` | Sustituida la explicación metalingüística por una descripción directa del uso de «tan campante». El ejemplo y los sinónimos ya eran claros. [DLE](https://dle.rae.es/campante) |
| ES | `cantinela` | Simplificados los dos sentidos; reescritos el sinónimo y el ejemplo para evitar una «letanía» menos conocida y repetir una situación concreta. [DLE](https://dle.rae.es/cantinela) |
| EN | `geology` | Reducida la definición a palabras comunes para la ciencia, los rasgos de un lugar y el sentido de libro; corregido el ejemplo para repetir la misma situación con el sinónimo. [Collins](https://www.collinsdictionary.com/dictionary/english/geology) |

## Lote 7

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atracon` | Retirada la etiqueta «coloquialmente» y explicados directamente el exceso en cualquier actividad, el exceso al comer o beber y el sentido regional de Panamá. Simplificados los sinónimos. [DLE](https://dle.rae.es/atrac%C3%B3n) |
| EN | `partition` | Agrupados sus sentidos de dividir, separar espacios, repartir propiedad y formar sumas; el ejemplo ahora muestra solo la acepción del separador. [Collins](https://www.collinsdictionary.com/dictionary/english/partition) |
| EN | `mood` | Reescritos los sentidos de sentimiento, ambiente y gramática con palabras corrientes; simplificados el sinónimo y el ejemplo. [Collins](https://www.collinsdictionary.com/dictionary/english/mood) |

## Lote 8

| Idioma | ID | Decisión |
|---|---|---|
| ES | `catfishing` | Quitada la nota sobre el origen y el uso del término; explicados el perfil falso y el engaño con frases cortas. Cambiados el sinónimo y el ejemplo. [Cambridge](https://dictionary.cambridge.org/dictionary/english/catfishing), [eSafety Commissioner](https://www.esafety.gov.au/key-topics/staying-safe/catfishing) |
| ES | `contrato-leonino` | Retirada la etiqueta «figurada» y la salvedad legal extensa; explicado el desequilibrio entre las partes con palabras sencillas. Rehechos el sinónimo y el ejemplo. [DLE](https://dle.rae.es/leonino) |

## Lote 9

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alud` | Reducida la definición a dos frases breves para el sentido físico y el figurado; conservado el ejemplo de rocas con «avalancha». [DLE](https://dle.rae.es/alud) |
| ES | `blindar` | Retirada la explicación metalingüística; separados el sentido de cubrir y el de proteger un derecho. Simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/blindar) |
| ES | `acreditativo` | Sustituida la explicación larga por una frase directa y cambiados «probatorio» y el ejemplo por palabras más sencillas. [DLE](https://dle.rae.es/acreditativo) |

## Lote 10

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cesacion` | Simplificada a la idea de fin o pausa; reemplazados «interrupción» y la explicación del contexto legal por un ejemplo directo. [DLE](https://dle.rae.es/cesaci%C3%B3n) |
| ES | `consideracion` | Conservados los sentidos de respeto y de pensar antes de decidir; cambiados la explicación, el sinónimo y el ejemplo para mostrar cada sentido con claridad. [DLE](https://dle.rae.es/consideraci%C3%B3n) |
| ES | `sancionatorio` | Sustituida la definición metalingüística por una explicación breve sobre los castigos por incumplir normas. El ejemplo usa un proceso concreto. [DLE](https://dle.rae.es/sancionatorio), [DLE: sanción](https://dle.rae.es/sanci%C3%B3n) |
| ES | `alimentario` | Retirada la nota comparativa difícil sobre «alimenticio»; definida la relación con los alimentos y rehecho el ejemplo con el mismo sentido. [DLE](https://dle.rae.es/alimentario) |

## Lote 11

| Idioma | ID | Decisión |
|---|---|---|
| ES | `apercibimiento` | Acortados los sentidos de aviso general y disciplinario; sustituida la explicación procesal por una descripción directa. Rehechos sinónimo y ejemplo. [DLE](https://dle.rae.es/apercibimiento) |
| ES | `certificacion` | Conservados los sentidos de acto y documento con palabras sencillas. Rehechos sinónimo y ejemplo para mostrar la constancia de cumplimiento. [DLE](https://dle.rae.es/certificaci%C3%B3n) |
| ES | `deslocalizacion` | Explicado el traslado de actividad y la acepción económica internacional, sin atribuirle un motivo salarial. Simplificados sinónimo y ejemplo. [EUR-Lex](https://eur-lex.europa.eu/legal-content/ES/TXT/?toc=OJ%3AC%3A2005%3A294%3ATOC&uri=uriserv%3AOJ.C_.2005.294.01.0045.01.SPA) |
| ES | `sobregiro` | Explicado el pago de un gasto sin saldo suficiente y el importe excedido; cambiados el sinónimo y el ejemplo. [CMF Educa](https://www.cmfchile.cl/educa/621/w3-article-27882.html) |

## Lote 12

| Idioma | ID | Decisión |
|---|---|---|
| ES | `absolutorio` | Reescrita la definición con palabras comunes y conservada la distinción entre no condenar y declarar inocencia. Simplificados sinónimo y ejemplo. [DLE](https://dle.rae.es/absolutorio) |
| ES | `antitetanica` | Retirada la explicación clínica sobre cuándo vacunar; se conserva el sentido de medicamento y el uso como nombre de vacuna. Emparejado el ejemplo. [DLE](https://dle.rae.es/antitet%C3%A1nico), [Ministerio de Sanidad](https://www.sanidad.gob.es/areas/alertasEmergenciasSanitarias/alertasActuales/infoDana/riesgoParaLaSalud/heridas.htm) |
| ES | `desahuciar` | Separados el desalojo legal y los sentidos de perder la esperanza o dar una enfermedad por incurable. Rehechos sinónimos y ejemplo en la misma situación. [DLE](https://dle.rae.es/desahuciar) |
| ES | `compensacion` | Resumidos el pago por daños, pérdidas o trabajo y el sentido legal de restar deudas. Simplificados el sinónimo y el ejemplo. [Código Civil, arts. 1195–1196](https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763&p=20250103&tn=0) |

## Lote 13

| Idioma | ID | Decisión |
|---|---|---|
| ES | `culebrilla` | Simplificada la explicación de la infección y acortado el ejemplo para mantener el mismo síntoma y lugar en ambas frases. [DLE](https://dle.rae.es/culebrilla), [Ministerio de Sanidad](https://www.sanidad.gob.es/areas/promocionPrevencion/vacunaciones/programasDeVacunacion/docs/Herpes_Zoster_Preguntasyrespuestas.pdf) |
| ES | `champar` | Quitada la etiqueta «coloquial» y separados los sentidos de decir algo desagradable y recordar un favor; emparejado el ejemplo. [DLE](https://dle.rae.es/champar) |
| ES | `comecocos` | Conservados los tres sentidos en dos frases directas; sustituida la explicación gramatical por palabras comunes. El ejemplo muestra el videojuego. [DLE](https://dle.rae.es/comecocos) |
| ES | `alegron` | Retirada la etiqueta «coloquial» y explicada la alegría con una frase directa; conservados el sinónimo y el ejemplo claros. [DLE](https://dle.rae.es/alegr%C3%B3n) |

## Lote 14

| Idioma | ID | Decisión |
|---|---|---|
| ES | `apoquinar` | Quitada la etiqueta «coloquial» y explicada directamente la obligación de pagar la parte de un gasto, casi siempre de mala gana. Conservados un sinónimo claro y el ejemplo emparejado. [DLE](https://dle.rae.es/apoquinar) |
| ES | `almohadazo` | Retiradas las etiquetas de categoría y registro que no aportaban significado. Acortada la definición y rehecho el ejemplo para sustituir el lema por «golpe de almohada». [DLE](https://dle.rae.es/almohadazo) |
| ES | `ablandabrevas` | Quitada la etiqueta «coloquial» y aclarado el sentido insultante con palabras corrientes. Rehechos el sinónimo y el ejemplo para mostrar el mismo sentido. [DLE](https://dle.rae.es/ablandabrevas) |

## Lote 15

| Idioma | ID | Decisión |
|---|---|---|
| ES | `besucar` | Retirada la etiqueta «familiar» y explicada la acción con palabras directas. Simplificados el sinónimo y el ejemplo emparejado. [DLE](https://dle.rae.es/besucar) |
| ES | `caspicias` | Quitada la etiqueta «coloquial» y sustituidos «residuos» y «consumir» por palabras más comunes. Ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/caspicias) |
| ES | `chapurrear` | Retirada la etiqueta «coloquialmente»; la definición explica directamente que se habla una lengua con dificultad y errores. Rehechos el sinónimo y el ejemplo emparejado. [DLE](https://dle.rae.es/chapurrear) |

## Lote 16

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aconchabarse` | Cambiado «concertarse o confabularse» por una explicación directa; conservado que a menudo se trata de algo ilegal. Simplificado el sinónimo y emparejado el ejemplo. [DLE](https://dle.rae.es/aconchabarse) |
| ES | `arrechucho` | Separados los dos sentidos con palabras comunes: malestar leve y un impulso fuerte de una emoción. Simplificados los sinónimos y el ejemplo del sentido de salud. [DLE](https://dle.rae.es/arrechucho) |
| ES | `bebistrajo` | Sustituidas «irregular», «extravagante» y «nauseabunda» por palabras más conocidas; conservados los sentidos de mezcla rara y bebida desagradable. Rehecho el ejemplo. [DLE](https://dle.rae.es/bebistrajo) |

## Lote 17

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achispar` | Quitada la etiqueta «coloquial» y expresados los dos usos con palabras directas: emborrachar un poco a alguien o quedar así al beber. Rehecho el ejemplo. [DLE](https://dle.rae.es/achispar) |
| ES | `afogar` | Reducida la explicación a su relación con «ahogar»; conservadas su antigüedad, su uso regional y la forma «ahogarse». [DLE](https://dle.rae.es/afogar) |
| ES | `agramar` | Explicados los dos sentidos con verbos comunes: machacar tallos para sacar fibra y golpear a alguien. Rehechos sinónimos y ejemplo. [DLE](https://dle.rae.es/agramar) |

## Lote 18

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acojonante` | Explicado el sentido de miedo o impresión intensa con palabras directas; conservada la marca de uso grosero de forma sencilla. Rehechos el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acojonante) |
| ES | `acojonar` | Sustituida la explicación circular por «asustar» o «sorprender mucho»; conservada la marca de uso grosero. Simplificado el sinónimo y rehecho el ejemplo. [DLE](https://dle.rae.es/acojonar) |
| ES | `alhaja` | Sustituidas las etiquetas «precioso» y «coloquialmente» por palabras directas; conservados los sentidos de objeto valioso y persona o cosa muy buena, a veces en broma. Simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/alhaja) |

## Lote 19

| Idioma | ID | Decisión |
|---|---|---|
| ES | `albondiguilla` | Explicados directamente sus sentidos de comida y de uso informal; simplificado el segundo sin perder su sentido. Conservados el sinónimo y el ejemplo del sentido de comida. [DLE](https://dle.rae.es/albondiguilla) |
| ES | `agachadita` | Simplificada la acción de ponerse en cuclillas y expresado el registro coloquial como uso informal. Rehechos el sinónimo y el ejemplo para mostrar una situación cotidiana. [DLE](https://dle.rae.es/agachadita) |
| ES | `alborotapueblos` | Sustituido «tumultuario» y la etiqueta «coloquialmente» por explicaciones directas de sus dos sentidos. Emparejados sinónimo y ejemplo para el sentido de animar una fiesta. [DLE](https://dle.rae.es/alborotapueblos) |

## Lote 20

| Idioma | ID | Decisión |
|---|---|---|
| ES | `bullebulle` | Sustituida «viveza excesiva» por una descripción directa, sin atribuir inteligencia; expresado el uso informal con palabras sencillas. Simplificados sinónimo y ejemplo. [DLE](https://dle.rae.es/bullebulle) |
| ES | `bucefalo` | Reformulada como un insulto informal dirigido a un hombre torpe o bruto. Rehechos el sinónimo y el ejemplo. [DLE](https://dle.rae.es/buc%C3%A9falo) |
| ES | `calaverada` | Sustituida la explicación circular sobre «calavera» por una acción irresponsable hecha sin pensar. Eliminada la nota de uso informal, innecesaria para entender el significado, y emparejado el ejemplo. [DLE](https://dle.rae.es/calaverada), [DLE: calavera](https://dle.rae.es/calavera) |

## Lote 21

| Idioma | ID | Decisión |
|---|---|---|
| ES | `din` | Sustituida la definición metalingüística por una explicación directa y breve; conservado el registro informal. [DLE](https://dle.rae.es/din) |
| ES | `chuminada` | Explicados directamente sus sentidos de tontería o cosa sin importancia; indicado el uso informal con palabras sencillas. [DLE](https://dle.rae.es/chuminada) |
| ES | `demontre` | Explicados directamente el sentido de «demonio» y sus usos para expresar sorpresa, admiración o disgusto. [DLE](https://dle.rae.es/demontre) |

## Lote 22

| Idioma | ID | Decisión |
|---|---|---|
| ES | `bocinazo` | Explicados directamente sus sentidos de sonido de bocina y grito para reprender. [DLE](https://dle.rae.es/bocinazo) |
| ES | `braguetazo` | Conservado el sentido de matrimonio por interés y explicada la diferencia económica o social con palabras sencillas; expresado el registro como uso informal. [DLE](https://dle.rae.es/braguetazo) |
| ES | `cenutrio` | Sustituida la etiqueta «coloquialmente» por una nota sencilla de uso informal y explicada directamente la palabra. [DLE](https://dle.rae.es/cenutrio) |

## Lote 23

| Idioma | ID | Decisión |
|---|---|---|
| ES | `caspia` | Sustituida la etiqueta «coloquialmente» por una explicación directa, conservada la marca regional y acortada la pareja de ejemplos. [DLE](https://dle.rae.es/caspia) |
| ES | `chafallo` | Explicados directamente sus sentidos de borrón y remiendo mal hecho; omitida la etiqueta de registro, innecesaria para entenderlos. [DLE](https://dle.rae.es/chafallo) |
| ES | `catapum` | Sustituido «onomatopéyica» por una explicación directa y expresado con palabras sencillas el uso para un tiempo muy lejano. [DLE](https://dle.rae.es/catapum) |

## Lote 24

| Idioma | ID | Decisión |
|---|---|---|
| ES | `andromina` | Explicados directamente embuste y enredo; conservada con palabras sencillas la indicación de que se usa más en plural. [DLE](https://dle.rae.es/andrómina) |
| ES | `atalayador` | Sustituido «que atalaya» y la etiqueta «coloquialmente» por explicaciones directas de sus dos usos. [DLE](https://dle.rae.es/atalayador), [DLE: atalayar](https://dle.rae.es/atalayar) |
| ES | `calmoso` | Explicados directamente sus sentidos de calma y lentitud o pereza; expresado el registro con palabras sencillas. [DLE](https://dle.rae.es/calmoso) |

## Lote 25

| Idioma | ID | Decisión |
|---|---|---|
| ES | `gazuza` | Sustituida «dicho de manera coloquial» por una nota breve de uso informal. [DLE](https://dle.rae.es/gazuza) |
| ES | `pipiolo-2` | Explicado directamente el sentido de niño o muchacho y conservada la nota de uso informal. [DLE](https://dle.rae.es/pipiolo) |
| ES | `momio-2` | Aclarado que se trata de algo valioso que se consigue barato o con poco esfuerzo; ajustado el ejemplo al sinónimo «ganga». [DLE](https://dle.rae.es/momio) |

## Lote 26

| Idioma | ID | Decisión |
|---|---|---|
| ES | `piripi` | Sustituida «dicho de manera coloquial» por una explicación directa y una nota sencilla de uso. [DLE](https://dle.rae.es/piripi) |
| ES | `pocilga-2` | Explicado directamente el sentido figurado y expresado el registro con palabras sencillas. [DLE](https://dle.rae.es/pocilga) |
| ES | `paston` | Sustituida la etiqueta «coloquialmente» por una definición directa; conservada la marca de uso en España. [DLE](https://dle.rae.es/past%C3%B3n) |

## Lote 27

| Idioma | ID | Decisión |
|---|---|---|
| ES | `pocima-3` | Explicado directamente que es un líquido que sabe mal; conservado el registro con una nota sencilla. [DLE](https://dle.rae.es/p%C3%B3cima) |
| ES | `redrojo-3` | Sustituida la etiqueta «dicho de forma coloquial» por una nota breve de uso informal. [DLE](https://dle.rae.es/redrojo) |
| ES | `plasta-2` | Sustituida «excremento» por la palabra cotidiana «caca» y conservada una nota sencilla de uso. [DLE](https://dle.rae.es/plasta) |

## Lote 28

| Idioma | ID | Decisión |
|---|---|---|
| ES | `pella-5` | Explicado directamente que se trata de dinero que se debe o se consigue con engaños; conservado el registro informal. [DLE](https://dle.rae.es/pella) |
| ES | `pelma-3` | Sustituida la etiqueta «coloquialmente» por una explicación directa de algo que resulta pesado o aburrido. [DLE](https://dle.rae.es/pelma) |
| ES | `pelon-3` | Sustituida «recursos económicos» por «dinero» y expresado el registro con palabras sencillas. [DLE](https://dle.rae.es/pel%C3%B3n) |

## Lote 29

| Idioma | ID | Decisión |
|---|---|---|
| ES | `peloneria` | Sustituida «subsistir» por «vivir» y explicada directamente la falta de lo necesario. [DLE](https://dle.rae.es/peloner%C3%ADa) |
| ES | `pelotillero` | Sustituido «ganarse su favor» por el objetivo directo de conseguir algo de la persona; conservado el registro informal. [DLE](https://dle.rae.es/pelotillero) |
| ES | `penazo` | Explicados directamente sus sentidos de persona o cosa que aburre o molesta; expresado el registro con palabras sencillas. [DLE](https://dle.rae.es/pe%C3%B1azo) |

## Lote 30

| Idioma | ID | Decisión |
|---|---|---|
| ES | `pellejo-5` | Sustituida la etiqueta «coloquialmente» por una explicación directa y una nota sencilla de uso. [DLE](https://dle.rae.es/pellejo) |
| ES | `peluca-2` | Explicado directamente el sentido de persona que lleva peluca; conservada la nota de uso informal. [DLE](https://dle.rae.es/peluca) |
| ES | `sacamuelas` | Conservado el sentido de «dentista» y aclarado con palabras sencillas que se usa como insulto. [DLE](https://dle.rae.es/sacamuelas) |

## Lote 31

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round2508-espichar-die-colloquial` | Sustituida «se usa de manera coloquial» por una nota sencilla de uso informal. [DLE](https://dle.rae.es/espichar) |
| ES | `round2762-fundir-spend` | Conservado el sentido de gastar todo el dinero y expresado el registro con palabras sencillas. [DLE](https://dle.rae.es/fundir) |
| ES | `round2771-gacha-mud` | Explicado directamente el sentido de barro o lodo; conservadas las notas de uso informal y plural. [DLE](https://dle.rae.es/gacha) |

## Lote 32

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round3288-lagarta-cunning-person` | Sustituida «pícara o taimada» y «dicho de forma coloquial» por una explicación directa; conservada la nota de registro. [DLE](https://dle.rae.es/lagarta) |
| ES | `sablazo-3` | Explicada directamente la petición insistente de dinero que no se devuelve; añadidos «sableada» y «sableo» como sinónimos respaldados por el DLE. [DLE](https://dle.rae.es/sablazo) |
| ES | `sable-2` | Sustituida «sacar dinero a otro o vivir a su costa» por una explicación sencilla; conservado el uso informal. [DLE](https://dle.rae.es/sable) |

## Lote 33

| Idioma | ID | Decisión |
|---|---|---|
| ES | `trotacalles` | Sustituida «coloquialmente» por una explicación directa de la persona que pasa mucho tiempo en la calle. [DLE](https://dle.rae.es/trotacalles) |
| ES | `zanganada` | Sustituida «impertinente» por «fuera de lugar» y explicados directamente los sentidos de acción o comentario torpe. [DLE](https://dle.rae.es/zanganada) |
| ES | `cursileria` | Explicados sus tres sentidos con una definición breve de «cursi»; acortada y emparejada la pareja de ejemplos. Conservada la marca informal del tercer sentido. [DLE](https://dle.rae.es/cursiler%C3%ADa), [DLE: cursi](https://dle.rae.es/cursi) |

## Lote 34

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cacumen` | Explicadas con palabras directas la acepción informal y la acepción en desuso; conservados ambos sentidos. [DLE](https://dle.rae.es/cacumen) |
| ES | `calderada` | Simplificada la descripción de lo que cabe en una caldera y aclarado el sentido informal de cantidad grande. [DLE](https://dle.rae.es/calderada) |
| ES | `cansera` | Simplificados sus dos sentidos; retirado «galbana» de los sinónimos y reescritos los ejemplos para mostrar una sola situación. [DLE](https://dle.rae.es/cansera) |

## Lote 35

| Idioma | ID | Decisión |
|---|---|---|
| ES | `b15-tijeretear-criticize` | Simplificada la crítica o el comentario negativo y conservado el uso informal. [DLE](https://dle.rae.es/tijeretear) |
| ES | `chamorra` | Sustituida «esquilada» por «rapada»; simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/chamorro) |
| ES | `chambon` | Sustituida «chiripa» por «casualidad» y resumidos los sentidos de poca habilidad y suerte. [DLE](https://dle.rae.es/chamb%C3%B3n) |

## Lote 36

| Idioma | ID | Decisión |
|---|---|---|
| ES | `caciquear` | Explicado directamente el abuso de autoridad o influencia y simplificada la acepción informal; retirado «mangonear». [DLE](https://dle.rae.es/caciquear) |
| ES | `cenagal` | Sustituido «cieno» por «barro» y simplificada la acepción informal del negocio difícil de abandonar; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/cenagal) |
| ES | `calandraca` | Simplificados los dos sentidos y sustituidas las etiquetas técnicas por situaciones concretas; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/calandraca) |

## Lote 37

| Idioma | ID | Decisión |
|---|---|---|
| ES | `catavinos` | Explicados directamente sus sentidos de persona que prueba vinos y persona que bebe mucho; reescritos los ejemplos para mostrar el oficio. [DLE](https://dle.rae.es/catavinos) |
| ES | `chapuceria` | Simplificados los sentidos de algo mal hecho y una mentira que parece verdad; depurados los sinónimos. [DLE](https://dle.rae.es/chapucer%C3%ADa) |
| ES | `chapurreo` | Sustituida «acción y efecto» por una explicación directa del habla con errores; ajustados sinónimos y ejemplos. [DLE](https://dle.rae.es/chapurreo), [DLE: chapurrear](https://dle.rae.es/chapurrear) |

## Lote 38

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chiringuito` | Sustituida la etiqueta coloquial por una explicación sencilla del uso como negocio; expresada directamente la valoración despectiva. [DLE](https://dle.rae.es/chiringuito) |
| ES | `comible` | Resumidos sus dos sentidos con palabras comunes; sustituidos los ejemplos repetidos por una pareja clara. [DLE](https://dle.rae.es/comible) |
| ES | `cuchuchear` | Explicados directamente los sentidos de hablar en voz baja y contar chismes; ajustados sinónimos y ejemplos. [DLE](https://dle.rae.es/cuchuchear) |

## Lote 39

| Idioma | ID | Decisión |
|---|---|---|
| ES | `feucho` | Aclarado que «feúcho» puede usarse con cariño o como insulto; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/fe%C3%BAcho) |
| ES | `empollar` | Explicada la incubación sin tecnicismos y simplificado el sentido informal de estudiar mucho. [DLE](https://dle.rae.es/empollar) |
| ES | `despelotarse` | Sustituida la etiqueta coloquial por una nota sencilla de uso informal y emparejado el ejemplo con su sinónimo. [DLE](https://dle.rae.es/despelotarse) |

## Lote 40

| Idioma | ID | Decisión |
|---|---|---|
| ES | `julepe` | Sustituida «coloquialmente» por una nota directa de uso informal; aclarados sus sentidos de golpe y regaño. [DLE](https://dle.rae.es/julepe) |
| ES | `morapio` | Simplificada la descripción del vino y expresado el uso informal con palabras comunes. [DLE](https://dle.rae.es/morapio) |
| ES | `muenda` | Explicado el sentido con palabras directas y añadida la referencia a Colombia. [DLE](https://dle.rae.es/muenda) |

## Lote 41

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atafagar` | Sustituidos «aturdir» e «importunidad» por palabras directas; conservados los sentidos de olores, insistencia y exceso de trabajo. [DLE](https://dle.rae.es/atafagar) |
| ES | `atiborrar` | Resumidos los usos de llenar en exceso y comer demasiado; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/atiborrar) |
| ES | `camastron` | Sustituidos «taimada» y «momento propicio» por una explicación directa; conservado el uso como adjetivo. [DLE](https://dle.rae.es/camastr%C3%B3n) |

## Lote 42

| Idioma | ID | Decisión |
|---|---|---|
| ES | `componenda` | Sustituido «censurable» por «deshonesto» y explicados sus tres sentidos con palabras comunes; ajustados ejemplo y sinónimos. [DLE](https://dle.rae.es/componenda) |
| ES | `emparrado` | Simplificadas las estructuras de parras y plantas trepadoras; explicado directamente el sentido informal del peinado. [DLE](https://dle.rae.es/emparrado) |
| ES | `embolismo-embuste-chisme` | Sustituida la etiqueta coloquial por una nota sencilla de uso informal; actualizados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/embolismo) |

## Lote 43

| Idioma | ID | Decisión |
|---|---|---|
| ES | `embotellar` | Sustituida «transportar» por «llevar» y aclarado el sentido de impedir que alguien avance. [DLE](https://dle.rae.es/embotellar) |
| ES | `empapelar` | Explicados con palabras comunes los sentidos de cubrir con papel e iniciar un proceso legal; ajustado el sinónimo. [DLE](https://dle.rae.es/empapelar) |
| ES | `endinar-consume` | Sustituida la fórmula «de manera coloquial» por una nota sencilla de uso informal y región. [DLE](https://dle.rae.es/endi%C3%B1ar) |

## Lote 44

| Idioma | ID | Decisión |
|---|---|---|
| ES | `codear` | Sustituidas las etiquetas gramaticales y «frecuentar» por acciones comunes; conservados los sentidos físicos y sociales. [DLE](https://dle.rae.es/codear) |
| ES | `dentera` | Simplificada la sensación física y explicado directamente el sentido informal de envidia o deseo fuerte; reescritos los ejemplos. [DLE](https://dle.rae.es/dentera) |
| ES | `chochez` | Sustituida «facultades mentales» y «afición» por palabras directas; conservados los sentidos de edad y cariño exagerado. [DLE](https://dle.rae.es/chochez), [DLE: chochear](https://dle.rae.es/chochear) |

## Lote 45

| Idioma | ID | Decisión |
|---|---|---|
| ES | `desmadre` | Sustituido «destetar» por «dejar de mamar» y explicado directamente el sentido de desorden o fiesta fuera de control. [DLE](https://dle.rae.es/desmadre) |
| ES | `despabilar` | Explicados el uso con una vela y el sentido de ayudar a alguien a estar más despierto o atento. [DLE](https://dle.rae.es/despabilar), [DLE: espabilar](https://dle.rae.es/espabilar) |
| ES | `descuajar` | Sustituidos «licuar», «de cuajo» y una explicación larga por acciones directas; ajustado el ejemplo al sinónimo. [DLE](https://dle.rae.es/descuajar) |

## Lote 46

| Idioma | ID | Decisión |
|---|---|---|
| ES | `maromo` | Sustituida «aire chulesco» por una descripción directa de la actitud; conservados el uso informal y la referencia a España. [DLE](https://dle.rae.es/maromo) |
| ES | `chachas` | Sustituida «empleadas domésticas» por tareas concretas; conservado el uso informal y emparejado el ejemplo. [DLE](https://dle.rae.es/chacho) |
| ES | `desbarbar` | Explicados con palabras comunes los sentidos de quitar raíces o fibras y de afeitar la barba. [DLE](https://dle.rae.es/desbarbar) |

## Lote 47

| Idioma | ID | Decisión |
|---|---|---|
| ES | `reumatismo` | Aclarado el sentido médico de inflamación articular y conservado el uso amplio para dolores sin causa concreta; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/reumatismo) |
| ES | `abocinar` | Explicados directamente los sentidos de ensanchar un tubo, caer de cara y la postura de un caballo. [DLE](https://dle.rae.es/abocinar) |
| ES | `acemila` | Sustituido «macho de carga» por «burro», explicado el uso como insulto y añadido un sinónimo para ese sentido. [DLE](https://dle.rae.es/ac%C3%A9mila) |

## Lote 48

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ceporro` | Explicados por separado el trozo de vid usado como leña y el insulto; cambiado el ejemplo para mostrar el segundo sentido. [DLE](https://dle.rae.es/ceporro) |
| ES | `chafarote` | Sustituido «alfanje» por «espada corta y ancha»; explicado con palabras comunes el uso informal. [DLE](https://dle.rae.es/chafarote) |
| ES | `cartuchera` | Simplificados la funda para cartuchos y el sentido plural de grasa en los muslos; reemplazados sinónimos difíciles. [DLE](https://dle.rae.es/cartuchera) |

## Lote 49

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cascar` | Separados el sentido de romper y los usos informales; aclarado que el golpe se da a alguien y ajustado el ejemplo del huevo. [DLE](https://dle.rae.es/cascar) |
| ES | `cascabelear` | Explicados sin tecnicismos los usos de hacer sonar cascabeles, actuar sin pensar y dar falsas esperanzas; ajustado el ejemplo para mostrar este último uso. [DLE](https://dle.rae.es/cascabelear) |
| ES | `chicharrera` | Explicados con palabras sencillas el oficio y los sentidos de calor y lugar caluroso; retirada una nota interna sobre otro uso. [DLE](https://dle.rae.es/chicharrera) |

## Lote 50

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acollonar` | Sustituido «acobardar» por «asustar mucho» y expresado el uso informal con palabras sencillas; simplificado el ejemplo. [DLE](https://dle.rae.es/acollonar) |
| ES | `aguachirle` | Explicados directamente sus sentidos de bebida aguada y cosa sin interés; retiradas las etiquetas y palabras menos comunes. [DLE](https://dle.rae.es/aguachirle) |
| ES | `biruje` | Simplificado el significado de frío y viento frío; expresado de forma sencilla su uso informal en España. [DLE](https://dle.rae.es/biruje) |

## Lote 51

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cancon` | Simplificadas las dos ideas del término: fantasma o personaje que asusta y persona o cosa que da miedo. [DLE](https://dle.rae.es/canc%C3%B3n), [DLE: bu](https://dle.rae.es/bu) |
| ES | `canguelo` | Sustituida la etiqueta gramatical por el significado directo y una nota sencilla sobre su uso informal; conservado solo «miedo» como sinónimo claro. [DLE](https://dle.rae.es/canguelo) |
| ES | `canturrear` | Sustituida la etiqueta gramatical y la expresión «a media voz» por «cantar en voz baja». [DLE](https://dle.rae.es/canturrear) |

## Lote 52

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cocorota` | Explicada directamente la parte alta de la cabeza y aclarado su uso para nombrar la cabeza; retirado «cogote» como sinónimo impreciso. [DLE](https://dle.rae.es/cocorota) |
| ES | `cocorronazo` | Aclarado que es un golpe dado con los dedos doblados y que se usa en Venezuela; ajustado el ejemplo. [DLE](https://dle.rae.es/cocorronazo) |
| ES | `cogorza` | Sustituida «embriaguez» por «borrachera» y acortado el ejemplo. [DLE](https://dle.rae.es/cogorza) |

## Lote 53

| Idioma | ID | Decisión |
|---|---|---|
| ES | `condumio` | Retirada la etiqueta gramatical; explicado directamente como comida preparada y conservado el uso informal. [DLE](https://dle.rae.es/condumio) |
| ES | `cotorreo` | Sustituida la explicación gramatical por una charla animada y ruidosa; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/cotorreo), [DLE: cotorrear](https://dle.rae.es/cotorrear) |
| ES | `comistrajo` | Sustituida «poco apetecible» por palabras corrientes y aclarada la mezcla rara de comida; reescrito el ejemplo. [DLE](https://dle.rae.es/comistrajo) |

## Lote 54

| Idioma | ID | Decisión |
|---|---|---|
| ES | `desparpajo` | Sustituidos «suma facilidad» y «desembarazo» por palabras directas; añadida su acepción regional de desorden. [DLE](https://dle.rae.es/desparpajo) |
| ES | `entendederas` | Explicada directamente la capacidad de entender y expresado con palabras sencillas su uso burlón; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/entendederas) |
| ES | `manduca` | Explicada directamente como comida, conservado el uso informal y retirado el sinónimo poco común «condumio». [DLE](https://dle.rae.es/manduca) |

## Lote 55

| Idioma | ID | Decisión |
|---|---|---|
| ES | `desesperar` | Simplificados los sentidos de perder la esperanza e impacientar; expresado con palabras directas su uso raro para quitarse la vida. [DLE](https://dle.rae.es/desesperar) |
| ES | `desfachatado` | Sustituidas «insolencia» y «desvergonzado» por una descripción directa; simplificados los sinónimos. [DLE](https://dle.rae.es/desfachatado) |
| ES | `desgraciar` | Simplificados los sentidos de dañar, afear, herir o matar; aclarado también el uso pronominal («arruinarse»). [DLE](https://dle.rae.es/desgraciar) |

## Lote 56

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cagalera` | Definición directa de «diarrea»; registro vulgar e informal expresado con palabras sencillas. [DLE](https://dle.rae.es/cagalera) |
| ES | `cagarruta` | Sustituida la fórmula metalingüística por «caca de animal»; precisado el uso vulgar e informal y simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/cagarruta) |
| ES | `cagueta` | Sustituida la etiqueta técnica «voz malsonante y coloquial» por una nota sencilla de uso; simplificado un sinónimo difícil. [DLE](https://dle.rae.es/cagueta) |

## Lote 57

| Idioma | ID | Decisión |
|---|---|---|
| ES | `bergante` | Sustituida «voz despectiva o jocosa» por una definición directa; conservado el sentido de «sinvergüenza». [DLE](https://dle.rae.es/bergante) |
| ES | `bobalicon` | Sustituido «aumentativo coloquial» por una explicación directa; simplificados los sinónimos. [DLE](https://dle.rae.es/bobalic%C3%B3n) |
| ES | `camaranchon` | Sustituida «voz despectiva» por una nota sencilla; explicada la ubicación con palabras comunes. [DLE](https://dle.rae.es/camaranch%C3%B3n) |

## Lote 58

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cabronada` | Reunidas las dos acepciones en una explicación directa; sustituida «voz malsonante y coloquial» por una nota sencilla. [DLE](https://dle.rae.es/cabronada) |
| ES | `carpanta` | Sustituido «voz coloquial» por una descripción directa y más simple de «hambre intensa»; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/carpanta) |
| ES | `mataburros` | Sustituida la fórmula «palabra coloquial» por una definición directa; conservada la nota sobre su uso en varios países americanos. [DLE](https://dle.rae.es/mataburros) |

## Lote 59

| Idioma | ID | Decisión |
|---|---|---|
| ES | `camastro` | Sustituido «lecho» y la etiqueta «voz despectiva» por una explicación directa. [DLE](https://dle.rae.es/camastro) |
| ES | `chiquilin` | Sustituida la explicación gramatical «diminutivo afectivo y coloquial» por palabras directas; conservado el tono cariñoso. [DLE](https://dle.rae.es/chiquil%C3%ADn) |
| ES | `casuca` | Sustituida «dicho de forma despectiva» por una nota sencilla; ajustados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/casuca) |

## Lote 60

| Idioma | ID | Decisión |
|---|---|---|
| ES | `churumbel` | Sustituida la etiqueta «uso coloquial» por una nota sencilla de uso; conservados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/churumbel) |
| ES | `cuartucho` | Sustituida la etiqueta «voz despectiva» y simplificados la explicación, los sinónimos y el ejemplo. [DLE](https://dle.rae.es/cuartucho) |
| ES | `cubata` | Sustituida «nombre coloquial» por una descripción directa de la bebida y una nota sencilla de uso. [DLE](https://dle.rae.es/cubata) |

## Lote 61

| Idioma | ID | Decisión |
|---|---|---|
| ES | `carcamal` | Sustituidas las etiquetas de registro por una explicación directa; simplificado el ejemplo con «anciano». [DLE](https://dle.rae.es/carcamal) |
| ES | `cursilon` | Sustituida la explicación gramatical «aumentativo coloquial» por una descripción directa de su significado. [DLE](https://dle.rae.es/cursil%C3%B3n) |
| ES | `meapilas` | Explicadas directamente sus dos acepciones y cambiado «término despectivo» por «insulto». [DLE](https://dle.rae.es/meapilas) |

## Lote 62

| Idioma | ID | Decisión |
|---|---|---|
| ES | `dedocracia` | Recortada la definición larga y sustituido el rótulo «coloquial y despectiva» por una explicación directa. [DLE](https://dle.rae.es/dedocracia) |
| ES | `gayola` | Sustituida «nombre coloquial» por el significado directo y conservada la nota de uso informal. [DLE](https://dle.rae.es/gayola) |
| ES | `quitapenas` | Sustituida la fórmula «nombre coloquial» por «licor»; simplificados el texto alternativo y los sinónimos. [DLE](https://dle.rae.es/quitapenas) |

## Lote 63

| Idioma | ID | Decisión |
|---|---|---|
| ES | `afatar` | Sustituida «verbo transitivo» y «aparejar» por una explicación directa; conservado el uso regional. [DLE](https://dle.rae.es/afatar) |
| ES | `almondiga` | Sustituidas «forma vulgar y desusada» y la explicación larga por una nota directa sobre su uso antiguo y popular. [DLE](https://dle.rae.es/alm%C3%B3ndiga) |
| ES | `argamandijo` | Sustituida «voz coloquial desusada» y simplificada la explicación de los objetos. [DLE](https://dle.rae.es/argamandijo) |

## Lote 64

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aquerarse` | Sustituido «apolillarse» por una descripción directa y corregido el ejemplo-sinónimo que no explicaba el sentido. [DLE](https://dle.rae.es/aquerarse) |
| ES | `ardeviejas` | Sustituida «nombre coloquial» por una descripción directa de la planta; conservada la relación con la aulaga. [DLE](https://dle.rae.es/ardeviejas) |
| ES | `berrin` | Sustituida la nota metalingüística y la variante poco clara por una explicación directa; simplificado el ejemplo. [DLE](https://dle.rae.es/berr%C3%ADn) |

## Lote 65

| Idioma | ID | Decisión |
|---|---|---|
| ES | `almendrera` | Simplificada la descripción del árbol y explicada con palabras directas la frase antigua «florecer la almendrera». [DLE](https://dle.rae.es/almendrera) |
| ES | `almondiguilla` | Sustituida «forma vulgar y desusada» por una explicación directa y una nota de uso acorde con el DLE; actualizado el ejemplo. [DLE](https://dle.rae.es/almondiguilla) |
| ES | `almorron` | Explicado con palabras directas cómo el montón guía el agua; retirado el sinónimo menos común «caballón». [DLE](https://dle.rae.es/almorr%C3%B3n) |

## Lote 66

| Idioma | ID | Decisión |
|---|---|---|
| ES | `depre` | Sustituidos «acortamiento» y «adjetivo coloquial» por una explicación directa de sus dos usos. [DLE](https://dle.rae.es/depre) |
| ES | `diano` | Sustituido «eufemismo coloquial» por una explicación sencilla del uso más suave de «diablo». [DLE](https://dle.rae.es/dia%C3%B1o) |
| ES | `dianche` | Sustituido «eufemismo coloquial» por una explicación sencilla y actualizado el ejemplo. [DLE](https://dle.rae.es/dianche) |

## Lote 67

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chufeta` | Explicados directamente sus dos sentidos; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/chufeta) [DLE](https://dle.rae.es/chofeta) |
| ES | `borronear` | Sustituida la explicación sobre el modo informal por una descripción directa de la acción; simplificado el ejemplo. [DLE](https://dle.rae.es/borronear) |
| ES | `espanolada` | Simplificada la explicación de la obra y conservada la nota sobre su uso despectivo con palabras directas. [DLE](https://dle.rae.es/españolado) |

## Lote 68

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achuchado` | Sustituida la etiqueta gramatical por el significado y conservada la nota de uso informal. [DLE](https://dle.rae.es/achuchado) |
| ES | `adulon` | Explicado directamente el sentido y conservadas con palabras sencillas las notas de uso. [DLE](https://dle.rae.es/adul%C3%B3n) |
| ES | `desentrampar` | Simplificados el significado y los ejemplos; se aclara la relación con las deudas y los objetos empeñados. [DLE](https://dle.rae.es/desentrampar) |

## Lote 69

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cobradero` | Sustituida la etiqueta gramatical por una explicación directa y simplificado el ejemplo financiero. [DLE](https://dle.rae.es/cobradero) |
| ES | `abreboca` | Simplificada la definición del aperitivo y actualizado el sinónimo para que sea más claro. [DLE](https://dle.rae.es/abreboca) |
| ES | `achuchon` | Sustituida la etiqueta gramatical; explicados sus sentidos con palabras directas. [DLE](https://dle.rae.es/achuch%C3%B3n) |

## Lote 70

| Idioma | ID | Decisión |
|---|---|---|
| EN | `sick-note` | Sustituida la etiqueta de uso por una explicación directa; conservada la denominación actual del Reino Unido. [NHS](https://www.nhs.uk/nhs-services/gps/getting-a-fit-note/) |
| EN | `strep` | Sustituida la explicación sobre la forma abreviada por el significado directo y una descripción sencilla de «strep throat». [CDC](https://www.cdc.gov/group-a-strep/about/strep-throat.html) |
| EN | `sync` | Explicado directamente cómo se sincronizan los datos y los eventos; conservada la nota sobre la forma corta. [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/sync) |

## Lote 71

| Idioma | ID | Decisión |
|---|---|---|
| ES | `stalkear` | Sustituida la etiqueta de registro por una explicación directa del uso en redes; simplificados el sinónimo y el ejemplo. [FundéuRAE](https://www.fundeu.es/recomendacion/espiar-acechar-o-acosar-mejor-que-stalkear/) |
| ES | `aborregado` | Sustituida la explicación gramatical por dos sentidos breves y directos. [DLE](https://dle.rae.es/aborregado) |
| ES | `abravecer` | Sustituida la etiqueta gramatical y el sinónimo difícil por dos explicaciones directas. [DLE](https://dle.rae.es/abravecer) [DLE](https://dle.rae.es/embravecer) |

## Lote 72

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aborregarse` | Sustituida la explicación gramatical por dos sentidos breves; actualizado el ejemplo-sinónimo. [DLE](https://dle.rae.es/aborregarse) |
| ES | `aborton` | Simplificados sus dos sentidos y actualizado el ejemplo para mostrar el nacimiento prematuro de una cría. [DLE](https://dle.rae.es/abort%C3%B3n) |
| ES | `aborujar` | Sustituida la explicación gramatical y la palabra difícil «borujos»; aclarado el uso pronominal. [DLE](https://dle.rae.es/aborujar) [DLE](https://dle.rae.es/borujo) |

## Lote 73

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abuelastro` | Simplificada la explicación de sus dos relaciones familiares; actualizados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/abuelastro) |
| ES | `abracadabrante` | Sustituida la etiqueta gramatical y «desconcertante» por una explicación directa. [DLE](https://dle.rae.es/abracadabrante) |
| ES | `abrotonar` | Sustituida la etiqueta gramatical por una explicación directa de los brotes; conservada la nota de poco uso. [DLE](https://dle.rae.es/abroto%C3%B1ar) |

## Lote 74

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abuhado` | Sustituido «abotagado» por «hinchado» y explicados sus dos sentidos. [DLE](https://dle.rae.es/abuhado) |
| ES | `abulico` | Sustituida la explicación de «abulia» por palabras directas; actualizado el ejemplo. [DLE](https://dle.rae.es/ab%C3%BAlico) |
| ES | `abrojal` | Explicado «abrojos» con palabras directas y simplificado el sinónimo. [DLE](https://dle.rae.es/abrojal) [DLE](https://dle.rae.es/abrojo) |

## Lote 75

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abuhardillado` | Explicadas directamente sus dos formas de uso; actualizado el ejemplo-sinónimo. [DLE](https://dle.rae.es/abuhardillado) [DLE](https://dle.rae.es/buhardilla) |
| ES | `abullonar` | Sustituida la referencia a «bullones» por una explicación directa de los pliegues. [DLE](https://dle.rae.es/abullonar) [DLE](https://dle.rae.es/bull%C3%B3n) |
| ES | `abstersivo` | Sustituida la explicación médica técnica por una descripción directa de su uso. [DLE](https://dle.rae.es/abstersivo) [DLE](https://dle.rae.es/absterger) |

## Lote 76

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abstinencia` | Acortada la definición y ampliada para incluir alimentos y actividades. [DLE](https://dle.rae.es/abstinencia) |
| ES | `abstractivo` | Sustituida la explicación de «abstraer» por una descripción del resultado. [DLE](https://dle.rae.es/abstractivo) |
| ES | `abstraer` | Sustituidos los términos gramaticales por descripciones directas de sus sentidos. [DLE](https://dle.rae.es/abstraer) |

## Lote 77

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abstruso` | Sustituida la explicación técnica por «difícil de entender» y actualizados los sinónimos. [DLE](https://dle.rae.es/abstruso) |
| ES | `abulia` | Reemplazado «disminución patológica» por una descripción directa de la falta de iniciativa. [DLE](https://dle.rae.es/abulia) |
| ES | `abulon` | Sustituido «gasterópodo» y «nacarada» por palabras más habituales; simplificado el ejemplo. [DLE](https://dle.rae.es/abul%C3%B3n) |

## Lote 78

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abulonar` | Añadida la marca regional y explicado «bulón» con palabras más comunes. [DLE](https://dle.rae.es/abulonar) |
| ES | `abunolar` | Sustituidos «huecos» y la referencia al buñuelo por palabras directas. [DLE](https://dle.rae.es/abu%C3%B1olar) |
| ES | `aburguesarse` | Reemplazada la explicación de «burguesía» por una descripción de esas costumbres. [DLE](https://dle.rae.es/aburguesar) |

## Lote 79

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aburrado` | Explicados sus dos sentidos con palabras directas y conservada su antigüedad de uso. [DLE](https://dle.rae.es/aburrado) |
| ES | `aburrarse` | Sustituida la definición circular por una explicación de la pérdida de capacidad para razonar. [DLE](https://dle.rae.es/aburrarse) [DLE](https://dle.rae.es/embrutecer) |
| ES | `aburujar` | Explicados «borujos» como «grumos» y actualizado el ejemplo. [DLE](https://dle.rae.es/aburujar) |

## Lote 80

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abusionero` | Explicada directamente la creencia en supersticiones y malos presagios. [DLE](https://dle.rae.es/abusionero) |
| ES | `abuzarse` | Quitada la etiqueta gramatical y conservada la postura corporal de su significado. [DLE](https://dle.rae.es/abuzarse) |
| ES | `abyecto` | Explicados sus sentidos actuales y antiguos con palabras más directas. [DLE](https://dle.rae.es/abyecto) |

## Lote 81

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acaballadero` | Cambiada «cubrir a las yeguas» por «aparearse» y explicados sus dos sentidos. [DLE](https://dle.rae.es/acaballadero) |
| ES | `acaballado` | Sustituida «perfil equino» por una comparación directa con la cabeza del caballo. [DLE](https://dle.rae.es/acaballado) |
| ES | `acaballar` | Simplificados los sentidos de superponer piezas y de apareamiento animal. [DLE](https://dle.rae.es/acaballar) |

## Lote 82

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acaballerar` | Explicado «dar condición de caballero» con palabras comunes y conservado que es poco usado. [DLE](https://dle.rae.es/acaballerar) |
| ES | `acaballonar` | Explicado «caballones» como montículos largos de tierra. [DLE](https://dle.rae.es/acaballonar) [DLE](https://dle.rae.es/caball%C3%B3n) |
| ES | `acabanar` | Explicada la construcción de un refugio mientras se cuida el ganado. [DLE](https://dle.rae.es/acaba%C3%B1ar) |

## Lote 83

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acabestrillar` | Explicada la caza con un buey de cabestrillo sin el término técnico. [DLE](https://dle.rae.es/acabestrillar) [DLE](https://dle.rae.es/buey) |
| ES | `acabildar` | Sustituida «juntar en un dictamen» por la acción de ponerse de acuerdo. [DLE](https://dle.rae.es/acabildar) |
| ES | `acabose` | Cambiado «lo último y extremo» por una explicación del colmo y su uso. [DLE](https://dle.rae.es/acabose) |

## Lote 84

| Idioma | ID | Decisión |
|---|---|---|
| ES | `academia` | Simplificada la definición de la sociedad oficial de especialistas. [DLE](https://dle.rae.es/academia) |
| ES | `academicismo` | Explicada directamente la relación con las reglas clásicas y su uso extendido. [DLE](https://dle.rae.es/academicismo) [DLE](https://dle.rae.es/acad%C3%A9mico) |
| ES | `academismo` | Definido el término directamente y añadida su frecuencia regional. [DLE](https://dle.rae.es/academismo) |

## Lote 85

| Idioma | ID | Decisión |
|---|---|---|
| ES | `academizar` | Explicada la acción de ajustar una obra a reglas académicas y conservado su tono despectivo. [DLE](https://dle.rae.es/academizar) |
| ES | `acaecer` | Simplificada la definición de «suceder» y añadido su sentido antiguo. [DLE](https://dle.rae.es/acaecer) [DLE](https://dle.rae.es/suceder) |
| ES | `acairelar` | Explicados los «caireles» como flecos colgantes. [DLE](https://dle.rae.es/acairelar) [DLE](https://dle.rae.es/cairel) |

## Lote 86

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acalia` | Sustituida la familia botánica por los nombres más conocidos de la planta. [DLE](https://dle.rae.es/acalia) |
| ES | `acamar` | Simplificado el sentido agrícola y añadido el sentido antiguo sobre animales. [DLE](https://dle.rae.es/acamar) |
| ES | `acambrayado` | Explicado el parecido con el cambray mediante sus rasgos textiles. [DLE](https://dle.rae.es/acambrayado) [DLE](https://dle.rae.es/cambray) |

## Lote 87

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acampo` | Sustituida «dehesa» por una descripción concreta del terreno y su uso. [DLE](https://dle.rae.es/acampo) [DLE](https://dle.rae.es/dehesa) |
| ES | `acanaladura` | Simplificada «ranura» y explicado su uso para el paso de líquidos. [DLE](https://dle.rae.es/acanaladura) |
| ES | `acanallado` | Sustituida «vil» por una descripción directa de la conducta. [DLE](https://dle.rae.es/acanallado) |

## Lote 88

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acanallar` | Sustituida «envilecer» por una descripción directa de la deshonestidad. [DLE](https://dle.rae.es/acanallar) |
| ES | `acandilado` | Explicados los sentidos de forma de lámpara y posición levantada. [DLE](https://dle.rae.es/acandilado) |
| ES | `acanillado` | Sustituida «canillas» por rayas y vetas irregulares en la tela. [DLE](https://dle.rae.es/acanillado) |

## Lote 89

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acanilladura` | Explicado el defecto de la tela con palabras concretas; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/acanilladura) [DLE](https://dle.rae.es/acanillado) |
| ES | `acantarar` | Explicada la cántara como medida para líquidos; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/acantarar) [DLE](https://dle.rae.es/c%C3%A1ntara) |
| ES | `acantilar` | Explicados los dos sentidos marineros con palabras más concretas; conservados ambos usos. [DLE](https://dle.rae.es/acantilar) [DLE](https://dle.rae.es/cantil) |

## Lote 90

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acantio` | Explicada la planta con rasgos visibles y sustituidos nombres científicos o poco claros. [DLE](https://dle.rae.es/acantio) |
| ES | `acantocito` | Sustituida la descripción médica técnica por la forma visible del glóbulo rojo. [DLE](https://dle.rae.es/acantocito) [NLM MeSH](https://meshb.nlm.nih.gov/record/ui?dcmsLinks=true&ui=D000050) |
| ES | `acarear` | Explicada la acción de poner a dos personas frente a frente; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/acarear) [DLE](https://dle.rae.es/carear) |

## Lote 91

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acaricida` | Sustituido «miticida» por una explicación directa y simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/acaricida) |
| ES | `acarnerado` | Descrita la forma de la cabeza del caballo con palabras más comunes. [DLE](https://dle.rae.es/acarnerado) |
| ES | `acaro` | Sustituida la descripción zoológica técnica por el parecido con una araña y su forma de vida. [DLE](https://dle.rae.es/%C3%A1caro) |

## Lote 92

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acarralar` | Separados sus dos sentidos y alineado el ejemplo con el sentido textil. [DLE](https://dle.rae.es/acarralar) |
| ES | `acarreador` | Explicada la labor de transporte de la cosecha con palabras comunes. [DLE](https://dle.rae.es/acarreador) |
| ES | `acarreo` | Simplificados el transporte y el sentido geológico. [DLE](https://dle.rae.es/acarreo) [Servicio Geológico Mexicano](https://www.sgm.gob.mx/Web/MuseoVirtual/Planeta/Geologia-Fisica.html) |

## Lote 93

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acartonado` | Separados sus usos literal y figurado; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/acartonado) |
| ES | `acasamatado` | Explicados sus dos usos mediante la cámara militar que define la casamata. [DLE](https://dle.rae.es/acasamatado) [DLE](https://dle.rae.es/casamata) |
| ES | `acatalecto` | Sustituido «pies métricos» por una explicación directa del ritmo y las sílabas. [DLE](https://dle.rae.es/acatalecto) [DLE](https://dle.rae.es/acatal%C3%A9ctico) |

## Lote 94

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acaudalado` | Sustituido «caudal» por «dinero o bienes» y actualizado el ejemplo. [DLE](https://dle.rae.es/acaudalado) |
| ES | `acceder` | Sustituida la expresión formal por «decir que sí»; actualizado el ejemplo. [DLE](https://dle.rae.es/acceder) |
| ES | `acceder-agree-to-idea-or-deal` | Simplificado el sentido de aceptar una idea o un acuerdo; ajustados sinónimo y ejemplo. [DLE](https://dle.rae.es/acceder) |

## Lote 95

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acceder-enter-place` | Verificada: definición, sinónimo y ejemplo ya explican el sentido con palabras comunes; se conservan. [DLE](https://dle.rae.es/acceder) |
| ES | `accesion` | Explicado el efecto legal sobre lo que produce o se añade a una propiedad; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/accesi%C3%B3n) |
| ES | `accesit` | Sustituido el lenguaje formal sobre certámenes por una explicación directa del premio. [DLE](https://dle.rae.es/acc%C3%A9sit) |

## Lote 96

| Idioma | ID | Decisión |
|---|---|---|
| ES | `accidentabilidad` | Explicada con palabras más directas la cantidad de accidentes; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/accidentabilidad) |
| ES | `accidentado` | Acotada al sentido del terreno que muestra el ejemplo; simplificados definición y ejemplo. [DLE](https://dle.rae.es/accidentado) |
| ES | `accidental-music` | Explicado el cambio que produce el signo en la nota; simplificados sinónimo y ejemplo. [DLE](https://dle.rae.es/accidental) |

## Lote 97

| Idioma | ID | Decisión |
|---|---|---|
| ES | `accidente-cerebrovascular` | Explicado el daño cerebral y sus causas con frases breves; simplificado el ejemplo y añadido «ataque cerebral» como sinónimo claro. [MedlinePlus](https://medlineplus.gov/spanish/stroke.html) |
| ES | `accionado` | Retirada la definición metalingüística; explicados con palabras sencillas los gestos que acompañan las palabras o la actuación. [DLE](https://dle.rae.es/accionado) |
| ES | `accionariado` | Simplificado el grupo al que se refiere y retirado un sentido no respaldado por el DLE; ajustados sinónimo y ejemplo. [DLE](https://dle.rae.es/accionariado) |

## Lote 98

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acebo` | Reducida la descripción botánica a hojas verdes, espinas y frutos rojos; sustituido el sinónimo raro y actualizado el ejemplo. [DLE](https://dle.rae.es/acebo) |
| ES | `acebollado` | Sustituida la referencia circular a «acebolladura» por una explicación directa de las capas separadas. [DLE](https://dle.rae.es/acebollado), [DLE: acebolladura](https://dle.rae.es/acebolladura) |
| ES | `acebolladura` | Explicada la separación de las capas de madera con palabras más corrientes; conservados sinónimo y situación del ejemplo. [DLE](https://dle.rae.es/acebolladura) |

## Lote 99

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acebuchal` | Separados sus dos sentidos y sustituida la referencia a «acebuche» por «olivo silvestre»; simplificados sinónimo y ejemplo. [DLE](https://dle.rae.es/acebuchal) |
| ES | `acebuche` | Explicado como olivo silvestre; simplificados su crecimiento, sus frutos y el ejemplo. [DLE](https://dle.rae.es/acebuche) |
| ES | `acebuchina` | Explicado el fruto con una comparación sencilla con la aceituna; actualizado el ejemplo. [DLE](https://dle.rae.es/acebuchina) |

## Lote 100

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acecinar` | Retirada la nota gramatical y simplificado cómo se sala, seca o ahúma la carne; acortado el ejemplo. [DLE](https://dle.rae.es/acecinar) |
| ES | `acefalia` | Explicados directamente el sentido literal y el de falta de dirección; simplificado el ejemplo. [DLE](https://dle.rae.es/acefalia) |
| ES | `aceifa` | Sustituida la etiqueta histórica y la palabra técnica «incursión» por un ataque militar explicado con claridad. [DLE](https://dle.rae.es/aceifa) |

## Lote 101

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aceitera` | Simplificados los sentidos del recipiente y el escarabajo; sustituido «alcuza» por una forma más clara y actualizado el ejemplo. [DLE](https://dle.rae.es/aceitera) |
| ES | `aceitero` | Separados el uso relativo al aceite, la persona que lo vende y los sentidos regionales; simplificado el ejemplo. [DLE](https://dle.rae.es/aceitero) |
| ES | `aceitunero` | Simplificados los sentidos de persona, actividad, lugar y época de cosecha; ajustado el ejemplo. [DLE](https://dle.rae.es/aceitunero) |

## Lote 102

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aceituni` | Explicados con palabras sencillas sus sentidos de tela medieval y decoración de edificios árabes; actualizado el ejemplo. [DLE](https://dle.rae.es/aceitun%C3%AD), [glosario de arquitectura de Protección Civil](https://ea1uro.com/proteccioncivil/vdm02522.htm) |
| ES | `aceituno` | Sustituida la descripción botánica técnica por una explicación directa; conservados el sinónimo y el ejemplo claros. [DLE](https://dle.rae.es/aceituno) |
| ES | `acelajado` | Sustituida la palabra poco común «celaje» por una explicación directa con nubes; conservados los ejemplos claros. [DLE](https://dle.rae.es/acelajado) |

## Lote 103

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acelerometro` | Explicado qué mide con acciones comunes; actualizado el ejemplo con una caída del móvil. [DLE](https://dle.rae.es/aceler%C3%B3metro) |
| ES | `acemileria` | Sustituidas «acémilas», «aparejos» y «oficio» por palabras más comunes; separados el lugar y el uso antiguo. [DLE](https://dle.rae.es/acemiler%C3%ADa) |
| ES | `acemilero` | Explicados con palabras sencillas el trabajo con mulas y el sentido adjetival; simplificado el sinónimo. [DLE](https://dle.rae.es/acemilero), [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/acemilero) |

## Lote 104

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acemita` | Explicado el tipo de pan con palabras comunes; sustituido el sinónimo circular y creado un ejemplo útil. [DLE](https://dle.rae.es/acemita), [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/acemita) |
| ES | `acemite` | Aclaradas la mezcla de salvado y harina y la preparación antigua de trigo tostado; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/acemite), [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/acemite) |
| ES | `acendrado` | Sustituida la metáfora «sin mancha» por «sin ningún defecto»; reemplazados los ejemplos genéricos por una situación clara. [DLE](https://dle.rae.es/acendrado) |

## Lote 105

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acendrar` | Explicado con palabras comunes cómo se limpia un metal precioso con fuego; actualizado el ejemplo y el sinónimo. [DLE](https://dle.rae.es/acendrar) |
| ES | `acensuar` | Explicada la carga legal como una renta anual sobre una propiedad; reemplazado el ejemplo genérico. [DLE](https://dle.rae.es/acensuar), [censo](https://dle.rae.es/censo) |
| ES | `acenero` | Explicada «aceña» como molino de agua; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/ace%C3%B1ero), [aceña](https://dle.rae.es/ace%C3%B1a) |

## Lote 106

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acepilladura` | Explicados directamente el alisado de madera y los restos que produce; actualizado el ejemplo. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/acepilladura), [acepillar](https://dle.rae.es/acepillar) |
| ES | `aceptabilidad` | Simplificados el sentido general y el uso en lingüística; sustituidos tecnicismos y ejemplo. [DLE](https://dle.rae.es/aceptabilidad) |
| ES | `aceptador` | Explicado quién acepta y aclarada la expresión «aceptador de personas»; cambiado el sinónimo difícil y el ejemplo. [DLE](https://dle.rae.es/aceptador), [acepción](https://dle.rae.es/acepci%C3%B3n) |

## Lote 107

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acequiero` | Sustituida la explicación de la acequia por canales de riego y reparto del agua; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/acequiero) |
| ES | `acerado` | Simplificados los sentidos de material, resistencia, crítica y tratamiento del hierro; actualizado el ejemplo. [DLE](https://dle.rae.es/acerado), [acerar](https://dle.rae.es/acerar), [aceración](https://dle.rae.es/aceraci%C3%B3n) |
| ES | `acerbidad` | Explicados con palabras comunes el sabor amargo y agrio, y el trato cruel; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/acerbidad), [acerbo](https://dle.rae.es/acerbo) |

## Lote 108

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acerbo` | Explicados con palabras comunes los sentidos de sabor y trato cruel; actualizados los sinónimos. [DLE](https://dle.rae.es/acerbo) |
| ES | `acereria` | Definida directamente como fábrica de acero y corregido el ejemplo. [DLE](https://dle.rae.es/acer%C3%ADa) |
| ES | `acerico` | Simplificados los dos sentidos de almohadilla y almohada; cambiado el sinónimo difícil y actualizado el ejemplo. [DLE](https://dle.rae.es/acerico) |

## Lote 109

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acerineo` | Simplificada la relación botánica con los arces; aclarado el uso antiguo y cambiado el ejemplo metalingüístico. [DLE](https://dle.rae.es/acer%C3%ADneo), [aceráceo](https://dle.rae.es/acer%C3%A1ceo) |
| ES | `acernadar` | Explicada la pasta de ceniza con palabras comunes; simplificado el ejemplo veterinario. [DLE](https://dle.rae.es/acernadar), [cernada](https://dle.rae.es/cernada), [cataplasma](https://dle.rae.es/cataplasma) |
| ES | `acerola` | Simplificados el aspecto y sabor del fruto; sustituidos el sinónimo y ejemplo difíciles. [DLE](https://dle.rae.es/acerola) |

## Lote 110

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acerolo` | Sustituida la descripción botánica técnica por una explicación breve del árbol y sus rasgos visibles; simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acerolo) |
| ES | `acerrimo` | Retirada la explicación gramatical del superlativo y expresados con palabras comunes los sentidos de firmeza y rechazo de ideas distintas. [DLE](https://dle.rae.es/ac%C3%A9rrimo) |
| ES | `aceruelo` | Explicado como silla para montar; conservados en una segunda frase los sentidos antiguos y actualizado el ejemplo. [DLE](https://dle.rae.es/aceruelo), [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/aceruelo) |

## Lote 111

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acervo` | Explicados los sentidos de bienes compartidos, transmisión entre generaciones y montón; simplificados los sinónimos. [DLE](https://dle.rae.es/acervo) |
| ES | `acetilcolina` | Sustituido el tecnicismo por la función de comunicación entre células nerviosas y movimiento muscular. [DLE](https://dle.rae.es/acetilcolina) |
| ES | `acetin` | Sustituida la descripción botánica por los rasgos visibles del arbusto; retirado el nombre científico y actualizado el ejemplo. [agracejo, DLE](https://dle.rae.es/agracejo) |

## Lote 112

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acetre` | Sustituido «aspersión» por la acción de rociar agua bendita; simplificado el ejemplo. [DLE](https://dle.rae.es/acetre) |
| ES | `acezante` | Explicados con palabras comunes los sentidos de respirar con dificultad y desear algo con fuerza; acortado el ejemplo. [DLE](https://dle.rae.es/acezante) |
| ES | `acezar` | Sustituida la definición circular y aclarados los sentidos de jadear y desear algo con fuerza. [DLE](https://dle.rae.es/acezar) |

## Lote 113

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achabacanar` | Sustituida la explicación circular por el efecto de volver algo vulgar o de mal gusto; actualizado el ejemplo. [DLE](https://dle.rae.es/achabacanar), [chabacano](https://dle.rae.es/chabacano) |
| ES | `achacable` | Reemplazadas «atribuible» e «imputable» por una frase común; actualizado el ejemplo. [DLE](https://dle.rae.es/achacable) |
| ES | `achacar` | Sustituidos los tecnicismos por «culpar» y simplificado el ejemplo. [DLE](https://dle.rae.es/achacar) |

## Lote 114

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achajuanado` | Explicado como «muy cansado» y conservada la marca de uso en Colombia; ejemplo cotidiano. [DLE](https://dle.rae.es/achajuanado), [chajuanado](https://dle.rae.es/chajuanado) |
| ES | `achajuanarse` | Explicada la sofocación de animales por trabajar con calor o estar muy gordos; conservada la marca de Colombia. [DLE](https://dle.rae.es/achajuanarse) |
| ES | `achancar` | Explicados en frases breves sus sentidos andaluces de aplastar, dejar sin respuesta, sentarse, agacharse y callarse; ejemplo concreto. [DLE](https://dle.rae.es/achancar) |

## Lote 115

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achantar` | Sustituidas las etiquetas gramaticales por los sentidos directos de intimidar, callarse, echarse atrás y esconderse; conservado el uso informal. [DLE](https://dle.rae.es/achantar) |
| ES | `achaparrarse` | Explicado como crecer bajo y ancho; conservado el sentido mexicano de agacharse mucho. [DLE](https://dle.rae.es/achaparrarse) |
| ES | `achaque` | Simplificados los sentidos comunes de molestia, enfermedad, defecto, excusa y tema. [DLE](https://dle.rae.es/achaque) |

## Lote 116

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achaquero` | Conservada la marca histórica y explicado como quien imponía o cobraba multas a ganaderos. [DLE](https://dle.rae.es/achaquero) |
| ES | `acharar` | Sustituidos los tecnicismos por «avergonzar» y «dar un susto»; conservado el uso andaluz de enfadar o dar celos. [DLE](https://dle.rae.es/acharar) |
| ES | `achares` | Simplificado como celos o penas por amor; conservada la marca de España. [DLE](https://dle.rae.es/achares) |

## Lote 117

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achicado` | Sustituida «aniñado» por una explicación directa del aspecto o comportamiento infantil. [DLE](https://dle.rae.es/achicado), [aniñado](https://dle.rae.es/ani%C3%B1ado) |
| ES | `achinar` | Sustituido «oblicuos» por «inclinados» y conservada la descripción como rasgos asociados; simplificado el ejemplo. [DLE](https://dle.rae.es/achinar) |
| ES | `achique` | Sustituida la definición circular por «sacar agua» de un barco o lugar inundado. [DLE](https://dle.rae.es/achique) |

## Lote 118

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achispar` | Explicados por separado el sentido de hacer que alguien beba demasiado y el de empezar a estar algo borracho. [DLE](https://dle.rae.es/achispar) |
| ES | `achocharse` | Simplificada la voz histórica como perder fuerza o claridad mental por la edad; se conserva el registro informal. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/achocharse) |
| ES | `achocolatado` | Explicado como un color marrón parecido al chocolate o algo de ese color. [DLE](https://dle.rae.es/achocolatado) |

## Lote 119

| Idioma | ID | Decisión |
|---|---|---|
| ES | `achuchado` | Explicado como tener problemas, sobre todo de dinero; retiradas las etiquetas gramaticales. [DLE](https://dle.rae.es/achuchado) |
| ES | `achuchar` | Sustituidos «azuzar» y «atosigar» por «animar a atacar» y «presionar»; conservados el empujón, el aplastamiento y el abrazo fuerte. [DLE](https://dle.rae.es/achuchar) |
| ES | `achuchon` | Explicados directamente los sentidos de abrazo, empujón y malestar repentino. [DLE](https://dle.rae.es/achuch%C3%B3n) |

## Lote 120

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aciago` | Sustituidos «infausto» y «de mal agüero» por «que trae desgracias»; conservado el sentido sustantivo en desuso. [DLE](https://dle.rae.es/aciago) |
| ES | `acibar` | Explicada la sustancia como jugo amargo de áloe y traducido su uso antiguo a palabras comunes. [DLE](https://dle.rae.es/acíbar) |
| ES | `acibarar` | Sustituidos «turbar el ánimo» y «desazón» por causar tristeza o disgusto; explicado el sentido literal. [DLE](https://dle.rae.es/acibarar) |

## Lote 121

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acibarrar` | Explicado como arrojar algo contra otra cosa; conservado que es una palabra antigua y poco usada. [DLE](https://dle.rae.es/acibarrar) |
| ES | `aciberar` | Sustituido «cibera» por el significado directo «moler o triturar»; conservado que es una palabra antigua. [DLE](https://dle.rae.es/aciberar) |
| ES | `acicalado` | Sustituida «extremadamente pulcro» por «muy limpio y bien arreglado»; aclarado el sentido como sustantivo. [DLE](https://dle.rae.es/acicalado) |

## Lote 122

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acicalador` | Sustituida «que acicala» por «persona que arregla»; explicado también como instrumento. [DLE](https://dle.rae.es/acicalador) |
| ES | `acicaladura` | Explicado como acción de arreglarse o limpiar algo; conservada la marca histórica. [acicaladura, DLE](https://dle.rae.es/acicaladura), [acicalador, DLE](https://dle.rae.es/acicalador) |
| ES | `acicate` | Sustituido «estímulo» por «algo que anima a actuar»; explicado también como una punta para guiar al caballo. [DLE](https://dle.rae.es/acicate) |

## Lote 123

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acicatear` | Explicado directamente como animar a actuar o esforzarse. [DLE](https://dle.rae.es/acicatear) |
| ES | `aciche` | Explicados sus dos sentidos: herramienta antigua para colocar suelos y sal mineral; simplificados los términos técnicos. [DLE](https://dle.rae.es/aciche) |
| ES | `acicular` | Explicada la forma de aguja; conservados los usos para hojas y fibras con palabras sencillas. [DLE](https://dle.rae.es/acicular) |

## Lote 124

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acidaque` | Simplificado como dinero o bienes que el esposo entregaba a la esposa al casarse; conservada su marca histórica. [Tesoro de los diccionarios históricos de la RAE](https://temporalweb.asale.org/tdhle/acidaque) |
| ES | `acidia` | Aclaradas la falta de ganas y la tristeza; añadidos sus sentidos de agrura, trato áspero, amarillez de plantas y pez plano. [DLE](https://dle.rae.es/acidia), [acedía](https://dle.rae.es/aced%C3%ADa) |
| ES | `acidimetria` | Sustituida «procedimiento analítico» por «prueba para saber cuánta acidez tiene un líquido». [DLE](https://dle.rae.es/acidimetria) |

`acidalio` no se incluye en los lotes activos: no aparece en el runtime porque la capa de fusiones lo elimina.

## Lote 125

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acidioso` | Explicado como alguien perezoso y con pocas ganas de hacer algo. [DLE](https://dle.rae.es/acidioso) |
| ES | `acidosis` | Simplificado como demasiado ácido en la sangre y los tejidos del cuerpo. [DLE](https://dle.rae.es/acidosis) |
| ES | `acidulo` | Sustituido «ligeramente ácido» por «un poco ácido». [DLE](https://dle.rae.es/ac%C3%ADdulo) |

## Lote 126

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aciemar` | Aclarado como abonar la tierra con estiércol; conservado su uso rural y regional. [Tesoro de los diccionarios históricos de la RAE](https://temporalweb.asale.org/tdhle/aciemar) |
| ES | `acientifico` | Explicado directamente como ignorar o rechazar la ciencia y sus métodos. [DLE](https://dle.rae.es/acient%C3%ADfico) |
| ES | `acierto-correct-result` | Conservada la definición directa de resultado correcto; el sinónimo y el ejemplo ya son claros. [DLE](https://dle.rae.es/acierto) |

## Lote 127

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acierto` | Añadidos los sentidos de resultado correcto, habilidad, prudencia y casualidad; actualizado el sinónimo. [DLE](https://dle.rae.es/acierto) |
| ES | `aciguatado` | Explicados sus sentidos de padecer ciguatera y tener la piel pálida y amarillenta. [DLE](https://dle.rae.es/aciguatado), [ciguatera](https://dle.rae.es/ciguatera) |
| ES | `aciguatar` | Explicado como mirar algo a escondidas o vigilarlo; conservado el uso de Andalucía. [DLE](https://dle.rae.es/aciguatar) |

## Lote 128

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acijado` | Aclarado como el color de una sal llamada acije; indicado que puede ser verde. [Tesoro de los diccionarios históricos de la RAE](https://temporalweb.asale.org/tdhle/acijado) |
| ES | `acije` | Explicado como una sal mineral de hierro, cobre o zinc, también llamada caparrosa. [Tesoro de los diccionarios históricos de la RAE](https://temporalweb.asale.org/tdhle/aceche), [DLE](https://dle.rae.es/caparrosa) |
| ES | `acijoso` | Explicado como algo que contiene acije o caparrosa. [Tesoro de los diccionarios históricos de la RAE](https://temporalweb.asale.org/tdhle/acijoso) |

## Lote 129

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acimentarse` | Explicado como establecerse o echar raíces; conservada la marca de palabra antigua. [DLE](https://dle.rae.es/acimentarse) |
| ES | `acimo` | Normalizada la forma visible a «ácimo» y explicado como pan sin levadura. [DLE](https://dle.rae.es/%C3%A1cimo) |
| ES | `acinesia` | Sustituida la frase nominal «dolencia referida a…» por una explicación directa del término médico. [DLE](https://dle.rae.es/acinesia) |

## Lote 130

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acintado` | Conservada la definición sencilla; cambiado el ejemplo genérico por uno contextual. [DLE](https://dle.rae.es/acintado) |
| ES | `acinturar` | Explicado como ajustar o estrechar algo por la cintura. [DLE](https://dle.rae.es/acinturar) |
| ES | `acion` | Aclarado como correa entre el estribo y la silla de montar; explicado qué es el estribo. [DLE](https://dle.rae.es/aci%C3%B3n) |

## Lote 131

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acionero` | Explicado directamente como la persona que hacía las correas de los estribos; conservada la marca de uso antiguo. [DLE: ación](https://dle.rae.es/aci%C3%B3n) |
| ES | `acipado` | Simplificado como un paño con los hilos muy juntos; eliminado el tecnicismo «percha». [DLE](https://dle.rae.es/acipado) |
| ES | `acirate` | Separados sus dos sentidos: loma que marca un lindero y lomo de tierra entre surcos. [DLE](https://dle.rae.es/acirate), [caballón](https://dle.rae.es/caball%C3%B3n) |

## Lote 132

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aciron` | Explicado directamente como uno de varios tipos de arce; conservado el ejemplo de árbol. [MITECO: ficha de Acer opalus](https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/publicaciones/Semillas%20-%20Fichas%20de%20especies%20A-B_tcm30-100336.pdf) |
| ES | `acivilar` | Simplificado «envilecer, abatir» como humillar o dejar sin ánimo; conservada la marca de uso antiguo. [DLE](https://dle.rae.es/acivilar) |
| ES | `aclamador` | Explicado como quien anima con gritos o aplausos; aclarado también su uso para nombrar a esa persona. [DLE](https://dle.rae.es/aclamador) |

## Lote 133

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aclamar` | Acortado a mostrar apoyo con gritos o aplausos; simplificados los sinónimos. [DLE](https://dle.rae.es/aclamar) |
| ES | `aclarado` | Simplificado el sentido heráldico y añadido el sentido de enjuagar, que también figura en el DLE. [DLE](https://dle.rae.es/aclarado) |
| ES | `aclarador` | Simplificado como algo que ayuda a entender; explicado el uso para productos que aclaran el pelo. [DLE](https://dle.rae.es/aclarador), [aclarar](https://dle.rae.es/aclarar) |

## Lote 134

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aclareo` | Explicado directamente como quitar plantas para dejar más espacio; reemplazados sinónimos técnicos. [DLE](https://dle.rae.es/aclareo) |
| ES | `aclavelado` | Simplificado como algo que se parece a un clavel. [DLE](https://dle.rae.es/aclavelado) |
| ES | `aclimatable` | Explicado directamente como algo que puede adaptarse a un clima nuevo. [DLE](https://dle.rae.es/aclimatable) |

## Lote 135

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aclimatar` | Simplificado como acostumbrar a un ser vivo a otro clima o ambiente, o acostumbrarse a él. [DLE](https://dle.rae.es/aclimatar) |
| ES | `aclocar` | Explicados sus dos sentidos: empollar los huevos y sentarse a gusto. Sustituidos sinónimos poco conocidos. [DLE](https://dle.rae.es/aclocar), [arrellanarse](https://dle.rae.es/arrellanarse) |
| ES | `aclorhidria` | Explicada como falta del ácido del estómago que ayuda a digerir los alimentos. [DLE](https://dle.rae.es/aclorhidria) |

## Lote 136

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aclorhidrico` | Explicado como relacionado con la falta de ácido en el estómago; aclarado también su uso para quien la tiene. [DLE](https://dle.rae.es/aclorh%C3%ADdrico) |
| ES | `acne` | Simplificado como un problema de la piel; cambiado el sinónimo técnico por una explicación común. [DLE](https://dle.rae.es/acn%C3%A9) |
| ES | `acobardado` | Explicado como tener miedo y no atreverse a actuar; conservado su uso para describir algo que expresa ese miedo. [DLE](https://dle.rae.es/acobardado) |

## Lote 137

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acobardar` | Simplificado como causar miedo o quitar el valor a alguien; cambiado «amedrentar» por un sinónimo común. [DLE](https://dle.rae.es/acobardar) |
| ES | `acobijar` | Explicado directamente como amontonar y apretar tierra alrededor de una planta. [DLE](https://dle.rae.es/acobijar), [aporcar](https://dle.rae.es/aporcar) |
| ES | `acobijo` | Simplificado como el montón de tierra que protege las raíces. [DLE](https://dle.rae.es/acobijo), [acobijar](https://dle.rae.es/acobijar) |

## Lote 138

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acobrado` | Explicado como parecido al cobre, también al hablar de la piel; sustituido «cobrizo» por una frase sencilla. [DLE](https://dle.rae.es/acobrado) |
| ES | `acocarse` | Explicado directamente para los frutos; quitados los términos menos conocidos «gorgojo» y «agusanarse». [DLE](https://dle.rae.es/acocarse), [coco](https://dle.rae.es/coco) |
| ES | `acoceador` | Sustituido «dar coces» por «dar patadas» y aclarado que se refiere a las patas traseras. [DLE](https://dle.rae.es/acoceador), [cocear](https://dle.rae.es/cocear) |

## Lote 139

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acocear` | Sustituido «dar coces» por «dar patadas con las patas traseras»; conservada la marca de uso poco frecuente. [DLE](https://dle.rae.es/acocear) |
| ES | `acochambrar` | Cambiado «cochambroso» por «ensuciar» y aclarado que se usa en Cuba y México. [DLE](https://dle.rae.es/acochambrar) |
| ES | `acocharse` | Simplificado como agacharse y acercar el cuerpo al suelo. [DLE](https://dle.rae.es/acocharse) |

## Lote 140

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acochinado` | Simplificadas sus acepciones antiguas y quitada la nota sobre el participio; la 24.ª edición del DLE recoge otra acepción. [Wikcionario: fuente histórica de 1866](https://es.wiktionary.org/wiki/acochinado), [DLE actual](https://dle.rae.es/acochinado) |
| ES | `acochinar` | Simplificados los sentidos de matar, asustar, acorralar una ficha o volverse sucio; quitados «degollar» e «intimidar». [DLE](https://dle.rae.es/acochinar) |
| ES | `acoclarse` | Explicado «ponerse en cuclillas» con palabras directas; conservada la marca de uso rural en Aragón. [DLE](https://dle.rae.es/acoclarse) |

## Lote 141

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acocotar` | Cambiado «cogote» y «acogotar» por «nuca» y una explicación directa del golpe mortal. [DLE](https://dle.rae.es/acocotar), [acogotar](https://dle.rae.es/acogotar) |
| ES | `acodado` | Simplificada la comparación «en forma de codo» y conservado el sentido de apoyarse. [DLE](https://dle.rae.es/acodado) |
| ES | `acodar` | Simplificados sus tres sentidos y explicado el uso agrícola sin «acodo» ni «tallo». [DLE](https://dle.rae.es/acodar) |

## Lote 142

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acodiciar` | Cambiado «codicia» por «desear mucho» y simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acodiciar) |
| ES | `acogedizo` | Explicado como algo fácil de recoger sin elegirlo; corregido el ejemplo que lo aplicaba al carácter de un pueblo. [DLE](https://dle.rae.es/acogedizo) |
| ES | `acogeta` | Simplificado como lugar donde refugiarse; conservada la marca de palabra antigua. La voz ya no figura en el DLE actual. [DLE 23.ª edición, PDF](https://biblioteca.umem.mx/books/RAE/Diccionario%20de%20la%20Lengua%20Espanola%20%28%20%28335%29/Diccionario%20de%20la%20Lengua%20Espano%20-%20RAE.pdf), [DLE actual](https://dle.rae.es/acogeta) |

## Lote 143

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acogido` | Acortado y aclarado como una persona que recibe ayuda, comida o alojamiento de una institución. [DLE](https://dle.rae.es/acogido) |
| ES | `acogimiento` | Resumidos sus sentidos como recibir o proteger por un tiempo y aceptar bien una propuesta. [DLE](https://dle.rae.es/acogimiento) |
| ES | `acogimiento-familiar` | Explicado con dos frases cortas y sencillas; aclarado que quien cuida no es el padre ni la madre legal. [DLE: acoger](https://dle.rae.es/acoger) |

## Lote 144

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acogombradura` | Explicado como la acción de poner tierra alrededor de una planta y el montón que queda; sustituidos sinónimos técnicos en las capas de corrección. [DLE: aporcar](https://dle.rae.es/aporcar) |
| ES | `acogombrar` | Cambiado «amontonar» por «poner» y aclarado que se hace para proteger la planta. [DLE: aporcar](https://dle.rae.es/aporcar) |
| ES | `acogotar` | Cambiado «cogote» por «nuca» y aclarados sus sentidos de sujetar o golpear. [DLE](https://dle.rae.es/acogotar) |

## Lote 145

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acogullado` | Cambiado «cogulla» por «capucha» y simplificado el ejemplo del monje. [DLE](https://dle.rae.es/acogullado) |
| ES | `acohombrar` | Sustituido «aporcar» por «poner tierra alrededor» en la definición, el ejemplo y la capa de sinónimos. [DLE: aporcar](https://dle.rae.es/aporcar) |
| ES | `acojinar` | Resumida la explicación de la costura y añadido el sentido de cubrir con material blando. [DLE](https://dle.rae.es/acojinar) |

## Lote 146

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acojonante` | Simplificada la definición y conservada la marca de palabra grosera. [DLE](https://dle.rae.es/acojonante) |
| ES | `acojonar` | Cambiada «sorprenderlo mucho» por «dejarlo muy impresionado» y conservada la marca de palabra grosera. [DLE](https://dle.rae.es/acojonar) |
| ES | `acolar` | Sustituidos términos de heráldica por palabras más comunes y aclarada la unión de los escudos y las familias. [DLE](https://dle.rae.es/acolar) |

## Lote 147

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acolchonar` | Sustituida «mullida» por una explicación concreta y añadida la protección frente a golpes o frío. [DLE](https://dle.rae.es/acolchonar) |
| ES | `acolitado` | Cambiados «ministerio litúrgico» y «acólito» por una explicación sencilla del servicio religioso. [DLE](https://dle.rae.es/acolitado) |
| ES | `acolitar` | Sustituida la referencia técnica al acólito por «ayudar durante una ceremonia». [DLE](https://dle.rae.es/acolitar) |

## Lote 148

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acolito` | Simplificada la definición del monaguillo y explicado el sentido de la persona autorizada para ayudar en el altar. [DLE](https://dle.rae.es/ac%C3%B3lito) |
| ES | `acollarar` | Conservada la definición sencilla y sustituido «collarar» por «poner un collar»; corregido el ejemplo. [DLE](https://dle.rae.es/acollarar) |
| ES | `acollonar` | Sustituida «acobardar» por una explicación directa y aclarado que es una palabra informal. [DLE](https://dle.rae.es/acollonar) |

## Lote 149

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acolmillado` | Eliminado «colmudo» por ser menos claro; se conserva «con colmillos». [DLE](https://dle.rae.es/acolmillado) |
| ES | `acombar` | Explicada la idea de curvar algo y quedar curvo sin usar «combar» o «arquear». [DLE](https://dle.rae.es/acombar) |
| ES | `acomedido` | Sustituida «servicial» y la frase abstracta por «persona que suele ayudar». [DLE](https://dle.rae.es/acomedido) |

## Lote 150

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acomedirse` | Cambiada la explicación formal por «ofrecerse para ayudar» y sustituido «brindarse». [DLE](https://dle.rae.es/acomedirse) |
| ES | `acometedor` | Eliminada la definición circular y aclarados sus sentidos de atacar o empezar algo. [DLE](https://dle.rae.es/acometedor) |
| ES | `acometer` | Simplificada la definición y eliminado «embestir»; se conservan los sentidos de atacar y empezar una tarea. [DLE](https://dle.rae.es/acometer) |

## Lote 151

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acometividad` | Explicados sus sentidos de tendencia a atacar y decisión para empezar algo; sustituido «ímpetu». [DLE](https://dle.rae.es/acometividad) |
| ES | `acomodable` | Sustituida la definición circular por una explicación directa. [DLE](https://dle.rae.es/acomodable) |
| ES | `acomodadizo` | Corregida la definición para referirse a una persona y añadido un ejemplo acorde con ese sentido. [DLE](https://dle.rae.es/acomodadizo) |

## Lote 152

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acomodaticio` | Simplificada la definición y sustituido «conformista» por «flexible»; ajustado el ejemplo. [DLE](https://dle.rae.es/acomodaticio) |
| ES | `acomodo` | Sustituidos «acción y efecto» y «disposición conveniente» por una explicación directa. [DLE](https://dle.rae.es/acomodo) |
| ES | `acompanador` | Eliminada la repetición de «acompaña» y simplificado el ejemplo musical. [DLE](https://dle.rae.es/acompa%C3%B1ador) |

## Lote 153

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acompasado` | Sustituida «a compás» por «ritmo regular» y añadido su uso para hablar o moverse despacio. [DLE](https://dle.rae.es/acompasado) |
| ES | `acompasar` | Eliminado «compás» técnico y explicada la acción como seguir el mismo ritmo. [DLE](https://dle.rae.es/acompasar) |
| ES | `acomplejado` | Sustituida la referencia al «complejo psicológico» por una explicación directa. [DLE](https://dle.rae.es/acomplejado) |

## Lote 154

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acomplejar` | Sustituido «complejo psicológico» por una explicación sencilla del efecto en la persona. [DLE](https://dle.rae.es/acomplejar) |
| ES | `acomplexionado` | Sustituida «complexión» por una descripción sencilla del cuerpo; ajustado el ejemplo. [DLE](https://dle.rae.es/acomplexionado) |
| ES | `acomunalar` | Cambiada la explicación técnica por «tener trato» y conservada la marca de palabra antigua. [DLE](https://dle.rae.es/acomunalar) |

## Lote 155

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acomunar` | Simplificada la definición y conservada su condición de palabra antigua; ajustado el ejemplo. [DLE](https://dle.rae.es/acomunar) |
| ES | `aconchabarse` | Simplificado el sentido y expresado el uso informal con palabras sencillas. [DLE](https://dle.rae.es/aconchabarse) |
| ES | `acondicionar` | Sustituida la explicación abstracta por una formulación concreta; simplificado el ejemplo. [DLE](https://dle.rae.es/acondicionar) |

## Lote 156

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acondroplasia` | Simplificada la explicación del crecimiento y sustituidos los tecnicismos en sinónimo y ejemplo. [DLE](https://dle.rae.es/acondroplasia) |
| ES | `aconduchar` | Sustituida «conducho» por «comida» y conservada la marca de palabra antigua. [DLE](https://dle.rae.es/aconduchar) · [conducho](https://dle.rae.es/conducho) |
| ES | `aconfesional` | Explicado el sentido con «religión» y un ejemplo concreto sobre un Estado sin religión oficial. [DLE](https://dle.rae.es/aconfesional) |

## Lote 157

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aconfesionalidad` | Reescrita la definición sin usar el lema y explicado el sentido religioso con palabras conocidas. [DLE](https://dle.rae.es/aconfesionalidad) |
| ES | `acongojador` | Sustituida «congoja» y los sinónimos difíciles por una explicación y un ejemplo más cotidianos. [DLE](https://dle.rae.es/acongojador) · [congoja](https://dle.rae.es/congoja) |
| ES | `acongojante` | Cambiada «congoja» por palabras sencillas y conservado el sentido de tristeza o preocupación. [DLE](https://dle.rae.es/acongojante) · [congoja](https://dle.rae.es/congoja) |

## Lote 158

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acongojar` | Reescrita la definición para explicar tristeza, preocupación y temor sin usar «congoja». [DLE](https://dle.rae.es/acongojar) · [congoja](https://dle.rae.es/congoja) |
| ES | `aconsejador` | Simplificada la definición y mantenido el uso como nombre de una persona. [DLE](https://dle.rae.es/aconsejador) |
| ES | `aconsonantar` | Explicada la rima con palabras corrientes e incluida la rima accidental. [DLE](https://dle.rae.es/aconsonantar) |

## Lote 159

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acontecedero` | Simplificada la definición y marcado el uso poco frecuente con palabras comunes. [DLE](https://dle.rae.es/acontecedero) |
| ES | `acontecer` | Sustituido el listado redundante por «pasar» y aclarado cómo se usa el verbo. [DLE](https://dle.rae.es/acontecer) |
| ES | `acontiado` | Explicada la posesión de tierras y conservada la marca de palabra antigua. [DLE](https://dle.rae.es/acontiado) |

## Lote 160

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acopetado` | Explicada la forma del copete con referencias a plumas y pelo levantados. [DLE](https://dle.rae.es/acopetado) |
| ES | `acopiador` | Simplificada la definición y aclarado el uso regional para quien compra productos del campo. [DLE](https://dle.rae.es/acopiador) |
| ES | `acopiar` | Sustituidos «víveres» y «provisiones» por ejemplos cotidianos de productos. [DLE](https://dle.rae.es/acopiar) |

## Lote 161

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acoplador` | Explicada su función como unión de dos piezas y simplificado el ejemplo. [DLE](https://dle.rae.es/acoplador) |
| ES | `acopladura` | Sustituida la fórmula abstracta por una explicación directa de la unión entre piezas. [DLE](https://dle.rae.es/acopladura) |
| ES | `acoplar` | Cambiados «encajados» y «circunstancia» por expresiones más comunes, conservando dos sentidos. [DLE](https://dle.rae.es/acoplar) |

## Lote 162

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acople` | Explicados sus usos regionales como una unión o una pieza que une. [DLE](https://dle.rae.es/acople) |
| ES | `acoquinar` | Cambiada la explicación abstracta por acciones directas y vocabulario común; se mantiene el uso informal. [DLE](https://dle.rae.es/acoquinar) |
| ES | `acorarse` | Simplificada la acepción emocional ya presente en la ficha. El DLE vigente recoge otro sentido: «enfermar, desmedrar». [DLE](https://dle.rae.es/acorarse) |

## Lote 163

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acorazar` | Explicados con palabras comunes los dos sentidos: cubrir con placas y proteger. [DLE](https://dle.rae.es/acorazar) |
| ES | `acorazonado` | Simplificada la definición y adelantado el sinónimo que explica claramente su forma. [DLE](https://dle.rae.es/acorazonado) |
| ES | `acorcharse` | Simplificadas sus dos acepciones y acortado el ejemplo, conservando el caso de la fruta. [DLE](https://dle.rae.es/acorcharse) |

## Lote 164

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acordante` | Explicado su sentido con palabras comunes y conservado que es una palabra antigua. [DLE](https://dle.rae.es/acordante) |
| ES | `acordonar` | Simplificado el uso de cerrar el paso y añadido el sentido de atar con un cordón. [DLE](https://dle.rae.es/acordonar) |
| ES | `acorneador` | Explicado con una descripción directa; se indica que es una palabra antigua. [DLE](https://dle.rae.es/acorneador) |

## Lote 165

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acornear` | Simplificada la acción y cambiado el ejemplo por una situación más común. [DLE](https://dle.rae.es/acornear) |
| ES | `acorralar` | Explicadas sus dos ideas con palabras directas y un ejemplo claro. [DLE](https://dle.rae.es/acorralar) |
| ES | `acorredor` | Sustituida la etiqueta técnica por una definición directa; el DLE vigente no marca desuso. [DLE](https://dle.rae.es/acorredor) |

## Lote 166

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acorrer` | Simplificada la ayuda y resumidos los usos antiguos con palabras comunes. [DLE](https://dle.rae.es/acorrer) |
| ES | `acorro` | Sustituida la definición abstracta y mantenido que es una palabra antigua. [DLE](https://dle.rae.es/acorro) |
| ES | `acorrucarse` | Cambiada la definición circular por una descripción concreta del movimiento. [DLE](https://dle.rae.es/acorrucarse) |

## Lote 167

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acortejarse` | Sustituida la etiqueta «antiguo» por el uso regional vigente y simplificada la definición. [DLE](https://dle.rae.es/acortejarse) |
| ES | `acorvar` | Cambiados los sinónimos circulares por una explicación directa de la forma curva. [DLE](https://dle.rae.es/acorvar) |
| ES | `acorzar` | Simplificada la explicación y conservado el uso regional de Aragón. [DLE](https://dle.rae.es/acorzar) |

## Lote 168

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acose` | Explicada directamente la molestia de perseguir o insistir mucho, con un ejemplo de denuncia. [DLE](https://dle.rae.es/acose) |
| ES | `acosmismo` | Explicada la idea filosófica con palabras comunes y conservada la posibilidad hipotética. [DLE](https://dle.rae.es/acosmismo) |
| ES | `acotado` | Sustituidos términos técnicos por límites y bordes claros, con un ejemplo concreto. [DLE](https://dle.rae.es/acotado) |

## Lote 169

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acotejar` | Simplificada la explicación regional y usado «poner cada cosa en su sitio»; actualizado el ejemplo. [DLE](https://dle.rae.es/acotejar) |
| ES | `acotillo` | Confirmada la definición directa; retirado un sinónimo poco claro y acortado el ejemplo. [TDHLE](https://temporalweb.asale.org/tdhle/acotillo) |
| ES | `acoyundar` | Explicado con palabras comunes cómo se unen los bueyes para tirar del arado. [DLE](https://dle.rae.es/acoyundar) |

## Lote 170

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acoyuntar` | Cambiada la definición con «yunta» por una explicación directa de cómo los labradores juntan sus animales. [DLE](https://dle.rae.es/acoyuntar) |
| ES | `acoyuntero` | Sustituidos «yunta» y «conjuntamente» por una descripción sencilla del campesino que aporta animales. [DLE](https://dle.rae.es/acoyuntar) |
| ES | `acrata` | Explicada la idea de eliminar toda autoridad y conservado el uso como nombre y adjetivo. [DLE](https://dle.rae.es/%C3%A1crata) |

## Lote 171

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acratico` | Explicada la relación con la idea de eliminar toda autoridad, sin usar «acracia». [DLE](https://dle.rae.es/acr%C3%A1tico) |
| ES | `acre` | Simplificado el sentido activo de olor o sabor fuerte y picante. [DLE](https://dle.rae.es/acre) |
| ES | `acrecentador` | Sustituida la definición circular por «Que hace que algo aumente» y mejorado el ejemplo. [DLE](https://dle.rae.es/acrecentador) |

## Lote 172

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acrecentar` | Reducidas las listas abstractas y conservados los sentidos de aumentar y mejorar. [DLE](https://dle.rae.es/acrecentar) |
| ES | `acreditacion` | Simplificada la explicación del documento que prueba una representación y permite entrar a ciertos lugares. [DLE](https://dle.rae.es/acreditaci%C3%B3n) |
| ES | `acreditacion-de-identidad` | Cambiada la definición técnica por una explicación directa de cómo se comprueba quién es alguien. [DLE](https://dle.rae.es/acreditaci%C3%B3n) |

## Lote 173

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acreditar` | Simplificada la explicación de probar un hecho o reconocer oficialmente el valor o la capacidad de alguien. [DLE](https://dle.rae.es/acreditar) |
| ES | `acreedor` | Explicado quién es con una frase directa; ajustados el sinónimo y su ejemplo al sentido de deber dinero; corregida después la frase del sinónimo en el ejemplo. [DLE](https://dle.rae.es/acreedor) |
| ES | `acreer` | Sustituida «conceder crédito» por «prestar» y conservada la indicación de que es una palabra antigua. [DLE](https://dle.rae.es/acreer) |

## Lote 174

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acrianzar` | Reducida la definición a los sentidos de criar y educar. [DLE](https://dle.rae.es/acrianzar) |
| ES | `acribadura` | Explicada la limpieza de semillas con palabras directas; rehechos el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acribadura) |
| ES | `acribillar` | Separados en dos frases los sentidos de herir, agujerear y hacer muchas preguntas; alineado después el ejemplo con la frase sinónima. [DLE](https://dle.rae.es/acribillar) |

## Lote 175

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acridido` | Explicado con la referencia conocida del saltamontes y la característica indicada por el DLE. [DLE](https://dle.rae.es/acr%C3%ADdido) |
| ES | `acriminador` | Sustituida la definición circular por una explicación directa de quién acusa. [DLE](https://dle.rae.es/acriminador) |
| ES | `acriminar` | Simplificada la definición a «acusar» y ajustados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acriminar) |

## Lote 176

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acrimonia` | Explicados por separado el trato duro y el sabor áspero; simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acrimonia) |
| ES | `acrisolador` | Reducidos los sentidos de purificar y fortalecer una cualidad. [DLE](https://dle.rae.es/acrisolador) |
| ES | `acrisolar` | Explicados por separado los sentidos de purificar metales y fortalecer una cualidad. [DLE](https://dle.rae.es/acrisolar) |

## Lote 177

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acristalamiento` | Explicados por separado la instalación de cristales y el conjunto instalado. [DLE](https://dle.rae.es/acristalamiento) |
| ES | `acristalar` | Sustituida la definición extensa por «poner cristales» y simplificado el ejemplo. [DLE](https://dle.rae.es/acristalar) |
| ES | `acristianado` | Simplificados los sentidos y conservada su marca de palabra antigua. [DLE](https://dle.rae.es/acristianado) |

## Lote 178

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acristianar` | Sustituida la definición circular por una explicación directa de convertir al cristianismo. [DLE](https://dle.rae.es/cristianizar) |
| ES | `acritud` | Simplificados por separado los sentidos del olor o sabor y del trato. [DLE](https://dle.rae.es/acritud) |
| ES | `acroamatico` | Explicada la forma de enseñanza con palabras cotidianas y mantenido el ejemplo. [DLE](https://dle.rae.es/acroam%C3%A1tico) |

## Lote 179

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acroe` | Explicado como un antiguo cargo de la corte, aclarado quién lo ejercía y retirado el sinónimo difícil. [DLE: acroy](https://dle.rae.es/acroy) |
| ES | `acromado` | Sustituida la referencia poco clara a un cromo por una imagen impresa y conservado el uso crítico. [DLE](https://dle.rae.es/acromado) |
| ES | `acromatico` | Separados los sentidos de óptica y biología con explicaciones breves. [DLE](https://dle.rae.es/acrom%C3%A1tico) |

## Lote 180

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acromatismo` | Explicada la propiedad de una lente sin usar «aberración cromática». [DLE](https://dle.rae.es/acromatismo) |
| ES | `acromatizar` | Explicado el ajuste de una lente y simplificado el ejemplo de los colores. [DLE](https://dle.rae.es/acromatizar) |
| ES | `acromatopsia` | Sustituida «percibir» por «ver» y explicado el alcance parcial o total. [DLE](https://dle.rae.es/acromatopsia) |

## Lote 181

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acromegalia` | Simplificada la causa y los cambios físicos descritos, manteniendo el exceso de hormona del crecimiento. [DLE](https://dle.rae.es/acromegalia), [NIDDK](https://www.niddk.nih.gov/health-information/endocrine-diseases/acromegaly) |
| ES | `acromegalico` | Simplificada la definición y sustituida la explicación difícil del ejemplo; alineada después la frase sinónima. [DLE](https://dle.rae.es/acromeg%C3%A1lico) |
| ES | `acrono` | Cambiada la definición circular por «que no ocurre en una época concreta» y corregido el ejemplo. [DLE: ácrono](https://dle.rae.es/%C3%A1crono) |

## Lote 182

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acropolis` | Explicada como la parte alta y protegida de una ciudad griega, con sus edificios principales. [DLE](https://dle.rae.es/acr%C3%B3polis) |
| ES | `acrostico` | Simplificada la definición y el ejemplo; actualizadas las dos capas editoriales que repetían la definición anterior. [DLE](https://dle.rae.es/acr%C3%B3stico) |

## Lote 183

| Idioma | ID | Decisión |
|---|---|---|
| ES | `actinico` | Sustituida la formulación técnica por una explicación directa de las lesiones causadas por el sol; simplificados sinónimo y ejemplo, y alineadas después las frases. [DLE](https://dle.rae.es/act%C3%ADnico) |
| ES | `actinio` | Explicado como un metal radiactivo muy raro y retirados detalles técnicos innecesarios para identificarlo. [DLE](https://dle.rae.es/actinio), [Royal Society of Chemistry](https://periodic-table.rsc.org/element/89/Actinium) |
| ES | `actinomices` | Simplificada la descripción de las bacterias y explicado el nombre de la infección que algunas causan. [MedlinePlus](https://medlineplus.gov/spanish/ency/article/000599.htm) |
| ES | `actinomicosis` | Explicada la infección con palabras comunes y simplificados el ejemplo y el sinónimo. [DLE](https://dle.rae.es/actinomicosis), [MedlinePlus](https://medlineplus.gov/spanish/ency/article/000599.htm) |

| ES | `acribadura` | Acortado el ejemplo del sinónimo para conservar la misma idea en una frase sencilla. [DLE](https://dle.rae.es/acribadura) |
| ES | `acristalamiento` | Simplificados el sinónimo y su ejemplo; conservada la idea de aislamiento del doble cristal. [DLE](https://dle.rae.es/acristalamiento) |
| ES | `acromatico` | Sustituido el tecnicismo del sinónimo por una imagen clara de la lente y sus colores. [DLE](https://dle.rae.es/acrom%C3%A1tico) |
| ES | `acromatizar` | Sustituido el ejemplo largo por una acción concreta sobre las franjas de color; alineado después con la frase sinónima. [DLE](https://dle.rae.es/acromatizar) |
| ES | `acromatopsia` | Acortado el ejemplo con el sinónimo para explicar directamente la pérdida de visión de los colores. [DLE](https://dle.rae.es/acromatopsia) |
| ES | `acromegalia` | Acortados el sinónimo y su ejemplo sin perder la referencia al exceso de hormona del crecimiento. [DLE](https://dle.rae.es/acromegalia) |
| ES | `acrostico` | Acortados los dos ejemplos y simplificado el sinónimo para que expresen la misma idea. [DLE](https://dle.rae.es/acr%C3%B3stico) |

## Lote 184

| Idioma | ID | Decisión |
|---|---|---|
| ES | `actinota` | Acortadas la definición y el ejemplo; conservado el nombre actual del mineral. [TDHLE](https://temporalweb.asale.org/tdhle/actinolita), [Museo de Mineralogía de la Universidad de Zaragoza](https://museomine.unizar.es/actinolita/) |
| ES | `actitudinal` | Sustituida la fórmula circular por una explicación directa y corregida la capa editorial que conservaba el sinónimo anterior. [DLE](https://dle.rae.es/actitudinal) |
| ES | `activador` | Explicados sus usos con palabras comunes y simplificados el sinónimo y el ejemplo; hecho coincidir después el ejemplo con la frase sinónima. [DLE](https://dle.rae.es/activador) |
| ES | `activar-estimular-una-actividad-o-respuesta` | Revisadas la definición y las dos frases; se conservan porque explican directamente la acción con un ejemplo claro. [DLE](https://dle.rae.es/activar) |

## Lote 185

| Idioma | ID | Decisión |
|---|---|---|
| ES | `actividades-extraescolares` | Explicada con palabras cotidianas y corregido el sinónimo que dejaba una frase poco natural. [DLE](https://dle.rae.es/extraescolar) |
| ES | `activismo` | Acortada la definición y reemplazados los sinónimos difíciles por una descripción concreta. [DLE](https://dle.rae.es/activismo) |
| ES | `actoral` | Sustituida la definición circular y actualizado el ejemplo de la capa editorial posterior. [DLE](https://dle.rae.es/actoral) |
| ES | `actualizacion-automatica` | Mantenida la explicación directa y corregido el sinónimo que confundía «automática» con «sin avisar». [DLE](https://dle.rae.es/actualizar) |

## Lote 186

| Idioma | ID | Decisión |
|---|---|---|
| ES | `actualizacion-de-la-renta` | Sustituida la idea de subida automática por un cambio previsto en el contrato. [BOE, art. 18](https://www.boe.es/eli/es/l/1994/11/24/29/con/20261002) |
| ES | `actualizacion-de-seguridad` | Simplificada la definición y aclarado que la actualización corrige fallos y protege los datos. [DLE](https://dle.rae.es/actualizar) |
| ES | `actualizador` | Acortada la definición y retirado el sinónimo técnico sobre software. [DLE](https://dle.rae.es/actualizar) |
| ES | `actuante` | Sustituida la fórmula jurídica larga por una explicación directa y un ejemplo concreto. [DLE](https://dle.rae.es/actuante) |
| ES | `actuarial` | Explicados con palabras comunes los cálculos relacionados con seguros y pensiones. [DLE](https://dle.rae.es/actuarial), [actuario de seguros](https://dle.rae.es/actuario) |

## Lote 187

| Idioma | ID | Decisión |
|---|---|---|
| ES | `actuosidad` | Simplificada la definición circular y conservada la marca de palabra antigua. [TDHLE](https://temporalweb.asale.org/tdhle/actuosidad), [DLE: actuoso](https://dle.rae.es/actuoso) |
| ES | `actuoso` | Sustituidos los términos poco comunes por «que hace las cosas con cuidado»; mantenida la marca de palabra antigua. [DLE](https://dle.rae.es/actuoso) |
| ES | `acuadrillar` | Explicados por separado sus sentidos de juntar y dirigir un grupo; retirado el tecnicismo gramatical. [DLE](https://dle.rae.es/acuadrillar) |
| ES | `acuantiar` | Sustituida «cuantía» por «cantidad» y simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/acuantiar) |
| ES | `acuarela` | Explicados con palabras comunes los sentidos de pintura, técnica y color; corregido el ejemplo redundante. [DLE](https://dle.rae.es/acuarela) |

## Lote 188

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abietaceo` | Retirada la jerga botánica; se explica el grupo con ejemplos conocidos. [DLE](https://dle.rae.es/abiet%C3%A1ceo), [pináceo](https://dle.rae.es/pin%C3%A1ceo) |
| ES | `ablativo` | Sustituida la etiqueta gramatical por una explicación directa y conservado el sentido médico. [DLE](https://dle.rae.es/ablativo), [ablación](https://dle.rae.es/ablaci%C3%B3n) |
| ES | `abobar` | Sustituida la fórmula de diccionario por los efectos que produce en una persona. [DLE](https://dle.rae.es/abobar), [embobar](https://dle.rae.es/embobar) |
| ES | `abocado` | Cambiada la explicación metalingüística por una descripción directa del vino. [DLE](https://dle.rae.es/abocado) |
| ES | `abollar` | Simplificados los tres sentidos y marcada de forma sencilla la acepción de Burgos. [DLE](https://dle.rae.es/abollar) |

## Lote 189

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acudiciar` | Cambiada la referencia circular por una explicación directa y marcada la palabra como antigua. [DLE](https://dle.rae.es/acudiciar), [acodiciar](https://dle.rae.es/acodiciar) |
| ES | `acuitar` | Sustituida «cuita» y retirada la etiqueta gramatical; se conserva el uso reflexivo. [DLE](https://dle.rae.es/acuitar) |
| ES | `acular` | Explicados por separado sus usos cotidianos y el sentido de navegación. [DLE](https://dle.rae.es/acular) |
| ES | `acunador` | Reemplazada la fórmula «adjetivo o sustantivo» por los usos de la palabra. [DLE](https://dle.rae.es/acu%C3%B1ador) |
| ES | `acurdarse` | Simplificada la definición y marcada como palabra antigua según su fuente histórica. [TDHLE](https://temporalweb.asale.org/tdhle/acurdarse) |

## Lote 190

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acusica` | Retirada la etiqueta gramatical y explicado el uso con una situación infantil concreta. [DLE](https://dle.rae.es/acusica) |
| ES | `acusique` | Sustituida la etiqueta «poco usado» por una nota directa sobre su frecuencia. [DLE](https://dle.rae.es/acusique) |
| ES | `acuson` | Cambiada la etiqueta gramatical por una definición directa y una marca de uso sencilla. [DLE](https://dle.rae.es/acus%C3%B3n) |
| ES | `abrogar` | Quitado el tecnicismo «verbo transitivo»; se explica qué ocurre con la norma. [DLE](https://dle.rae.es/abrogar) |
| ES | `acuclillarse` | Explicada la postura con acciones concretas y retirado «verbo pronominal». [DLE](https://dle.rae.es/acuclillarse) |

## Lote 191

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acuartar` | Sustituida «yunta» y «animales de tiro» por una acción concreta; conservada la marca de León. [DLE](https://dle.rae.es/acuartar) |
| ES | `aculturar` | Simplificado el concepto cultural y eliminado «verbo transitivo». [DLE](https://dle.rae.es/aculturar) |
| ES | `acumulador` | Separados sus sentidos de reunir cosas y guardar energía; retiradas las etiquetas gramaticales. [DLE](https://dle.rae.es/acumulador) |
| ES | `adaguar` | Explicado con palabras comunes el uso regional para dar agua al ganado. [DLE](https://dle.rae.es/adaguar) |
| ES | `adecuar` | Cambiada la definición técnica por una explicación directa con una situación corriente. [DLE](https://dle.rae.es/adecuar) |

## Lote 192

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adecentar` | Explicados sus sentidos con acciones concretas; retirada la etiqueta «verbo transitivo». [DLE](https://dle.rae.es/adecentar) |
| ES | `adelgazante` | Cambiadas las etiquetas gramaticales por una explicación directa de sus dos usos. [DLE](https://dle.rae.es/adelgazante) |
| ES | `adentrarse` | Sustituida la etiqueta gramatical y simplificados sus sentidos de lugar y tema. [DLE](https://dle.rae.es/adentrarse) |
| ES | `adepto` | Retirada «adjetivo o sustantivo» y explicado con palabras comunes qué hace esa persona. [DLE](https://dle.rae.es/adepto) |
| ES | `adiestrar` | Explicados con verbos comunes el aprendizaje de personas y animales. [DLE](https://dle.rae.es/adiestrar) |

## Lote 193

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adamascar` | Sustituida la explicación sobre damasco por una descripción concreta del dibujo tejido. [DLE](https://dle.rae.es/adamascar) |
| ES | `adardear` | Simplificada la definición y expresada su baja frecuencia con palabras comunes. [DLE](https://dle.rae.es/adardear) |
| ES | `adargar` | Explicados sus sentidos con palabras conocidas y retirada la etiqueta gramatical. [DLE](https://dle.rae.es/adargar) |
| ES | `adecenar` | Cambiada «por decenas» por «grupos de diez» y añadida la idea de dividir. [DLE](https://dle.rae.es/adecenar) |
| ES | `adentellar` | Sustituida la etiqueta gramatical por una explicación directa de morder. [DLE](https://dle.rae.es/adentellar) |

## Lote 194

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agalludo` | Explicados directamente sus dos sentidos y conservada la diferencia regional en la capa de corrección editorial. [DLE](https://dle.rae.es/agalludo) |
| ES | `agazapar` | Sustituida una definición imprecisa por los sentidos de esconderse, acechar y ocultar. [DLE](https://dle.rae.es/agazapar) |
| ES | `ahitera` | Cambiada la explicación formal por «empacho» y conservada la nota de poco uso. [DLE](https://dle.rae.es/ahitera) |
| ES | `ahombrado` | Explicados directamente sus dos sentidos con palabras comunes y ajustado el ejemplo al lema exacto. [DLE](https://dle.rae.es/ahombrado) |
| ES | `ajuntar` | Sustituida la etiqueta gramatical y regional por una explicación directa. [DLE](https://dle.rae.es/ajuntar) |

## Lote 195

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ajuston` | Sustituida la etiqueta gramatical por el sentido regional de apretón. [DLE](https://dle.rae.es/ajust%C3%B3n) |
| ES | `aleonar` | Cambiada la definición coloquial general por el sentido de Chile. [DLE](https://dle.rae.es/aleonar) |
| ES | `alfarnate` | Ajustada al sentido dominicano del DLE y retirada la etiqueta anticuada. [DLE](https://dle.rae.es/alfarnate) |
| ES | `alicaido` | Simplificados sus sentidos de debilidad y pérdida de posición. [DLE](https://dle.rae.es/alica%C3%ADdo) |
| ES | `alicantina` | Explicada directamente la trampa y conservada su nota de uso informal. [DLE](https://dle.rae.es/alicantina) |

## Lote 196

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aldeorrio` | Retirada la etiqueta metalingüística y explicada la forma despectiva de «aldea». [TDHLE](https://temporalweb.asale.org/tdhle/aldeorrio), [ASJU](https://ojs.ehu.eus/index.php/ASJU/article/download/7313/8467) |
| ES | `almidonado` | Explicados directamente el tratamiento de la ropa y el uso para una persona. [DLE](https://dle.rae.es/almidonado) |
| ES | `almiranta` | Sustituida «nave capitana» por «barco del almirante» y simplificada la segunda acepción. [DLE](https://dle.rae.es/almiranta) |
| ES | `almodrote` | Explicados por separado la salsa y el sentido coloquial poco usado. [DLE](https://dle.rae.es/almodrote) |
| ES | `amolar` | Simplificados los sentidos de afilar y molestar y corregidos los ejemplos. [DLE](https://dle.rae.es/amolar) |

## Lote 197

| Idioma | ID | Decisión |
|---|---|---|
| ES | `bragado` | Sustituida la explicación metalingüística por sentidos directos; añadida la acepción «con intención de hacer daño» de la edición actual del DLE. [DLE](https://dle.rae.es/bragado) |
| ES | `cachetear` | Explicados directamente el golpe y el sentido de Puerto Rico; reemplazada «de gorra» por palabras comunes. [DLE](https://dle.rae.es/cachetear) |

## Lote 198

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round2718-forrarse-rich` | Quitada la etiqueta «habla coloquial» y explicado directamente que significa hacerse muy rico; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/forrar) |
| ES | `round2718-forrarse-eat` | Quitada la etiqueta «habla coloquial» y explicado directamente que significa comer hasta llenarse; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/forrar) |
| ES | `rayar-4` | Explicado directamente el sentido de molestar o enfadar mucho; conservada una nota sencilla de uso informal. [DLE](https://dle.rae.es/rayar) |
| ES | `rayar-5` | Sustituida la etiqueta metalingüística por el sentido directo de «hacer que alguien pierda la razón». [DLE](https://dle.rae.es/rayar) |
| ES | `sobar-sleep-colloquial` | Sustituida la etiqueta de uso por «dormir» y conservada una nota breve de informalidad. [DLE](https://dle.rae.es/sobar) |

## Lote 199

| Idioma | ID | Decisión |
|---|---|---|
| ES | `pasma` | Sustituida la etiqueta metalingüística por una explicación directa; conservada una nota sencilla de uso informal. [DLE](https://dle.rae.es/pasma) |
| ES | `quisicosa` | Explicado directamente el sentido de misterio o pregunta difícil; indicada su informalidad con palabras comunes. [DLE](https://dle.rae.es/quisicosa) |
| ES | `trinquis` | Cambiada la fórmula «en el habla coloquial» por una definición directa y breve. [DLE](https://dle.rae.es/trinquis) |
| ES | `zapatiesta` | Sustituida la etiqueta coloquial por una explicación directa del alboroto o la pelea. [DLE](https://dle.rae.es/zapatiesta) |
| ES | `malasangre` | Sustituida la etiqueta coloquial por una explicación directa de cómo es esa persona. [DLE](https://dle.rae.es/malasangre) |

## Lote 200

| Idioma | ID | Decisión |
|---|---|---|
| ES | `besucon` | Sustituida la etiqueta gramatical por una explicación directa y una nota breve de uso informal. [DLE](https://dle.rae.es/besuc%C3%B3n) |
| ES | `cinefilo` | Reducida una definición repetitiva a la idea directa de que a alguien le gusta el cine. [DLE](https://dle.rae.es/cin%C3%A9filo) |
| ES | `zamacuco` | Explicados los dos sentidos con frases breves; se conservan la variación regional y la informalidad. [DLE](https://dle.rae.es/zamacuco) |
| ES | `clamoreo` | Explicados por separado el ruido repetido y la petición insistente; simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/clamoreo) |
| ES | `garatero` | Cambiada la fórmula «dicho de una persona» por una explicación directa de la conducta. [DLE](https://dle.rae.es/garatero) |

## Lote 201

| Idioma | ID | Decisión |
|---|---|---|
| EN | `snoopy` | Sustituida la etiqueta de registro por una explicación directa; conservada su carga negativa. [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/snoopy) |
| EN | `jumpy-market-2344` | Simplificada la explicación y el ejemplo; conservada una nota breve de uso informal. [Cambridge](https://dictionary.cambridge.org/dictionary/english/jumpy) |
| EN | `hairy-5` | Separados el sentido literal y el uso figurado con palabras directas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/hairy) |
| EN | `funny-strange-or-unusual` | Simplificada la acepción de «funny» que significa «extraño» y conservado el ejemplo correspondiente. [Cambridge](https://dictionary.cambridge.org/dictionary/english/funny) |
| EN | `round2596-mourning-wail` | Reducida la explicación y corregido el ejemplo para que coincida con el sinónimo. [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/mourning) |

## Lote 202

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alumnado` | Retirada la explicación sobre la clase gramatical y reducido el sinónimo a «grupo de estudiantes». [DLE](https://dle.rae.es/alumnado) |
| ES | `gestante` | Sustituida la explicación gramatical por una definición directa y conservada su relación con textos médicos. [DLE](https://dle.rae.es/gestante) |
| ES | `adoptando` | Retiradas las etiquetas jurídicas y gramaticales; corregida la restricción innecesaria a menores. [DLE](https://dle.rae.es/adoptando) |
| ES | `cesante` | Simplificados sus sentidos y conservada una nota breve sobre el uso regional. [DLE](https://dle.rae.es/cesante) |
| ES | `forense` | Simplificados los sentidos de pruebas judiciales y especialista; ajustados sinónimo y ejemplo. [DLE](https://dle.rae.es/forense) |

## Lote 203

| Idioma | ID | Decisión |
|---|---|---|
| ES | `auto-judicial` | Simplificada la definición legal y sustituida la etiqueta gramatical por el sentido. [DLE](https://dle.rae.es/auto) |
| ES | `en-directo` | Retirada la fórmula «dicho de una emisión» y explicado el momento de la transmisión. [DLE](https://dle.rae.es/directo) |
| ES | `codigo-abierto` | Acortada la definición y conservada la diferencia entre código abierto y precio gratuito. [OSI](https://opensource.org/osd) |
| ES | `autoinmune` | Sustituida la explicación técnica por una referencia clara a las defensas del cuerpo. [DLE](https://dle.rae.es/autoinmune) |
| ES | `monoparental` | Cambiado «progenitor» por palabras más conocidas y ajustado el ejemplo. [DLE](https://dle.rae.es/monoparental) |

## Lote 204

| Idioma | ID | Decisión |
|---|---|---|
| ES | `intestado` | Sustituida la fórmula «dicho de una persona» por el sentido directo. [DLE](https://dle.rae.es/intestado) |
| ES | `laborable` | Explicado qué significa para un día, con palabras comunes. [DLE](https://dle.rae.es/laborable) |
| ES | `pluriempleado` | Cambiada «dicho de una persona» y «pluriempleo» por una explicación directa. [DLE](https://dle.rae.es/pluriempleado) |
| ES | `semielaborado` | Cambiada «dicho de un producto» por una explicación concreta. [DLE](https://dle.rae.es/semielaborado) |
| ES | `embargable` | Explicado quién puede retener el bien y para qué. [DLE](https://dle.rae.es/embargable) |

## Lote 205

| Idioma | ID | Decisión |
|---|---|---|
| ES | `asperges` | Cambiada «antífona» por «oración» y explicada la locución directamente. [DLE](https://dle.rae.es/asperges) |
| ES | `chapeton` | Simplificadas la inexperiencia, la enfermedad antigua y la locución. [DLE](https://dle.rae.es/chapet%C3%B3n) |
| ES | `chipen` | Explicados «verdad» y «bondad»; la locución «de chipé» queda en su entrada propia. [DLE](https://dle.rae.es/chip%C3%A9n), [chipé](https://dle.rae.es/chip%C3%A9) |
| ES | `cuezo` | Sustituida «artesa» y explicada la locución «meter el cuezo». [DLE](https://dle.rae.es/cuezo) |
| ES | `descosido` | Cambiada «trabazón» por «orden» y explicada la locución con palabras directas. [DLE](https://dle.rae.es/descosido) |

## Lote 206

| Idioma | ID | Decisión |
|---|---|---|
| ES | `sancionar` | Reunidos los sentidos de aprobar y castigar en dos frases directas. [DLE](https://dle.rae.es/sancionar) |
| ES | `aplicado` | Simplificada la explicación de una persona atenta; conservado el sentido de algo puesto en práctica. [DLE](https://dle.rae.es/aplicado) |
| ES | `maleducado` | Cambiada la fórmula «dicho de un niño» por una explicación directa. [DLE](https://dle.rae.es/maleducado) |
| ES | `laborioso` | Retirada la etiqueta «dicho de una persona» y mantenido el sentido de esfuerzo. [DLE](https://dle.rae.es/laborioso) |
| ES | `consumible` | Cambiada la explicación técnica por «que se gasta al usarlo». [DLE](https://dle.rae.es/consumible) |

## Lote 207

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acuatizar` | Sustituida «dicho de una aeronave» por el sentido directo. [DLE](https://dle.rae.es/acuatizar) |
| ES | `transgenico` | Simplificada la explicación de los genes añadidos y su propósito. [DLE](https://dle.rae.es/transg%C3%A9nico) |
| ES | `urbanizable` | Acortada la definición y conservada la nota sobre permisos de construcción. [DLE](https://dle.rae.es/urbanizable) |
| ES | `apelable` | Explicado qué se puede pedir que revise un juez. [DLE](https://dle.rae.es/apelable) |
| ES | `antirrobo` | Cambiada «dicho de un sistema» por una explicación directa. [DLE](https://dle.rae.es/antirrobo) |

## Lote 208

| Idioma | ID | Decisión |
|---|---|---|
| ES | `confluir` | Reunidos en dos frases los sentidos de juntarse y coincidir. [DLE](https://dle.rae.es/confluir) |
| ES | `cosmopolita` | Simplificadas las acepciones de persona y lugar; precisado el sentido zoológico. [DLE](https://dle.rae.es/cosmopolita) |
| ES | `consonante` | Sustituida la explicación fonética técnica y aclarados los sentidos de rima y conformidad. [DLE](https://dle.rae.es/consonante) |
| ES | `cojear` | Simplificados los sentidos de caminar, mueble y uso figurado; ajustado el ejemplo al sentido físico. [DLE](https://dle.rae.es/cojear) |
| ES | `decapodo` | Conservada la definición breve y sustituido el ejemplo automático por uno cotidiano. [DLE](https://dle.rae.es/dec%C3%A1podo) |

## Lote 209

| Idioma | ID | Decisión |
|---|---|---|
| ES | `concursado` | Explicado el proceso legal por deudas con palabras directas; actualizado el ejemplo. [DLE](https://dle.rae.es/concursado) |
| ES | `autorizador` | Sustituida «dicho de» por «que da permiso» y simplificado el ejemplo. [DLE](https://dle.rae.es/autorizador) |
| ES | `circular` | Separados en dos frases los sentidos de aviso y forma circular. [DLE](https://dle.rae.es/circular) |
| ES | `interlocutorio` | Simplificada la explicación de una decisión judicial que no cierra el juicio. [DLE](https://dle.rae.es/interlocutorio) |
| ES | `concursada` | Simplificado el proceso judicial por deudas y conservada la variación regional. [DLE](https://dle.rae.es/concursado) |

## Lote 210

| Idioma | ID | Decisión |
|---|---|---|
| ES | `descastado` | Reunidos los sentidos de ingratitud, rechazo del origen y uso taurino. [DLE](https://dle.rae.es/descastado) |
| ES | `criba` | Simplificados los sentidos del utensilio, la selección y la parte de una planta. [DLE](https://dle.rae.es/criba) |
| ES | `atrampar` | Explicados directamente los sentidos de atrapar, atascar un conducto y bloquear un pestillo. [DLE](https://dle.rae.es/atrampar) |
| ES | `arrullar` | Reunidos los sentidos de acunar, atraer con arrullos y decir palabras cariñosas. [DLE](https://dle.rae.es/arrullar) |
| ES | `correoso` | Revisión de seguimiento: separados en frases directas los sentidos de flexibilidad, alimento que pierde calidad y resistencia física; retirado «dúctil». [DLE](https://dle.rae.es/correoso) |

## Lote 211

| Idioma | ID | Decisión |
|---|---|---|
| ES | `competente` | Separados el sentido de capacidad y el uso legal de una autoridad. [DLE](https://dle.rae.es/competente) |
| ES | `aerobus` | Simplificadas las definiciones del avión grande y del autobús aeroportuario regional. [DLE](https://dle.rae.es/aerob%C3%BAs) |
| ES | `aglutinante` | Cambiada la explicación técnica por unir elementos y formar palabras juntando partes. [DLE](https://dle.rae.es/aglutinante) |
| ES | `allegado` | Quitada la fórmula «dicho de» y explicados los sentidos personales y de cercanía. [DLE](https://dle.rae.es/allegado) |
| ES | `buenaventura` | Separadas la buena suerte y la predicción del futuro; actualizado el ejemplo. [DLE](https://dle.rae.es/buenaventura) |

## Lote 212

| Idioma | ID | Decisión |
|---|---|---|
| ES | `admisibilidad` | Explicada como posibilidad de aceptar algo según las reglas; ajustado el ejemplo legal. [DLE](https://dle.rae.es/admisibilidad) |
| ES | `adiamantado` | Reunidos los sentidos de brillo, dureza, talla y adorno con diamantes. [DLE](https://dle.rae.es/adiamantado) |
| ES | `bisiesto` | Explicado el día adicional de febrero y resumida la regla para años de siglo. [DLE](https://dle.rae.es/bisiesto) |
| ES | `alcotan` | Simplificada la descripción del ave y ajustado el sinónimo al ejemplo. [DLE](https://dle.rae.es/alcot%C3%A1n) |
| ES | `alcaiceria` | Simplificados el mercado de seda y el cobro histórico de impuestos. [DLE](https://dle.rae.es/alcaicer%C3%ADa) |

## Lote 213

| Idioma | ID | Decisión |
|---|---|---|
| ES | `copar` | Simplificados los sentidos de ocupar puestos, apostar todo el dinero y capturar una fuerza enemiga. [DLE](https://dle.rae.es/copar) |
| ES | `desbordar` | Explicados con palabras directas los sentidos de rebosar, superar, agobiar, descontrolarse y dejar atrás a un defensa. [DLE](https://dle.rae.es/desbordar) |
| ES | `ahocicar` | Explicados directamente el castigo de un animal y los sentidos de vencer o rendirse en una disputa. [DLE](https://dle.rae.es/ahocicar) |
| ES | `descorche` | Explicadas la retirada de la corteza y el pago a acompañantes por las bebidas que piden los clientes. [DLE](https://dle.rae.es/descorche) |
| ES | `contrafigura` | Explicados directamente el parecido y la sustitución teatral. [DLE](https://dle.rae.es/contrafigura) |

## Lote 214

| Idioma | ID | Decisión |
|---|---|---|
| ES | `subsanar` | Resumidos los sentidos de corregir, reparar un daño, completar y disculpar. [DLE](https://dle.rae.es/subsanar) |
| ES | `requerimiento` | Explicada como petición o aviso formal; aclarado el sentido jurídico. [DLE](https://dle.rae.es/requerimiento) |
| ES | `interponer` | Separados el sentido de poner entre cosas, mediar por alguien y pedir una revisión formal. [DLE](https://dle.rae.es/interponer) |
| ES | `resolucion` | Simplificados los sentidos de resolver un problema, decidir y solucionar en matemáticas. [DLE](https://dle.rae.es/resoluci%C3%B3n) |
| ES | `suministro` | Sustituida la fórmula «acción y efecto» por la entrega de bienes, servicios y productos. [DLE](https://dle.rae.es/suministro) |

## Lote 215

| Idioma | ID | Decisión |
|---|---|---|
| ES | `garantia` | Acortada la explicación de la garantía de un producto y alineado el ejemplo con el primer sinónimo. [DLE](https://dle.rae.es/garant%C3%ADa) |
| ES | `solicitud` | Separados en dos frases la petición y el documento que la presenta; simplificado el ejemplo. [DLE](https://dle.rae.es/solicitud) |
| ES | `seguridad-social` | Explicados los servicios que ofrece y aclarada la variación entre países. [DLE](https://dle.rae.es/seguridad#seguridad-social) |
| ES | `salario-minimo` | Resumida como el pago mínimo que fija la ley. [DLE](https://dle.rae.es/salario#salario-minimo) |
| ES | `vertigo` | Simplificados el giro, la pérdida de equilibrio y el miedo a caer desde una altura. [DLE](https://dle.rae.es/v%C3%A9rtigo) |

## Lote 216

| Idioma | ID | Decisión |
|---|---|---|
| ES | `curatela` | Cambiada la idea de sustitución por apoyo para decidir; aclarado el marco español. [DLE](https://dle.rae.es/curatela), [BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2021-9233) |
| ES | `demandante` | Explicada como persona que presenta una demanda ante un juez; actualizado el ejemplo. [DLE](https://dle.rae.es/demandante) |
| ES | `derecho-defensa` | Acortada la definición y expresado el derecho con palabras corrientes. [DLE](https://dle.rae.es/defensa) |
| ES | `aire-acondicionado` | Acortada la definición y reemplazado «climatización» por una explicación concreta. [DLE](https://dle.rae.es/aire#aire-acondicionado) |
| ES | `tarjeta-credito` | Simplificados el uso y la devolución del dinero; retirado el sinónimo «plástico para pagar a plazos». [DLE](https://dle.rae.es/tarjeta#tarjeta-de-cr%C3%A9dito) |

## Lote 217

| Idioma | ID | Decisión |
|---|---|---|
| ES | `inversion` | Acortada la explicación de usar recursos para obtener un beneficio; cambiado el ejemplo alternativo a una frase directa. [DLE](https://dle.rae.es/inversi%C3%B3n) |
| ES | `banca-online` | Sustituida «hacer operaciones del banco» por trámites en la web o el móvil; corregido el ejemplo redundante. |
| ES | `reunion` | Retirada la fórmula «acción y efecto» y explicado el encuentro de forma directa. [DLE](https://dle.rae.es/reuni%C3%B3n) |
| ES | `aumento` | Quitada la causa incorrectamente limitada a rendimiento o cambio de puesto; explicada como subida de sueldo. [DLE](https://dle.rae.es/aumento) |
| ES | `comite-empresa` | Acortada la definición del grupo elegido para representar los intereses del personal. [DLE](https://dle.rae.es/comit%C3%A9#comit%C3%A9-de-empresa) |

## Lote 218

| Idioma | ID | Decisión |
|---|---|---|
| ES | `apartheid` | Simplificada la explicación histórica y conservado el uso figurado. [DLE](https://dle.rae.es/apartheid) |
| ES | `balanza` | Sustituida la explicación técnica por el uso para pesar; resumidos los sentidos figurados y económicos. [DLE](https://dle.rae.es/balanza) |
| ES | `ayuntamiento` | Explicadas de forma directa las dos acepciones de gobierno municipal y edificio. [DLE](https://dle.rae.es/ayuntamiento) |
| ES | `cantaro` | Acortada la descripción de la vasija y aclarados la medida de vino y el uso «a cántaros». [DLE](https://dle.rae.es/c%C3%A1ntaro) |
| ES | `comisario` | Retirada la definición circular y aclarados sus usos policial, público y de exposiciones. [DLE](https://dle.rae.es/comisario) |

## Lote 219

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agujeta` | Eliminada la etiqueta gramatical y aclarados los usos de cordón y dolor muscular. [DLE](https://dle.rae.es/agujeta) |
| ES | `aflorar` | Sustituidas las etiquetas de transitividad por explicaciones directas de sus sentidos. [DLE](https://dle.rae.es/aflorar) |
| ES | `columpiar` | Explicados directamente el movimiento en un columpio y los usos figurados. [DLE](https://dle.rae.es/columpiar) |
| ES | `comunicacion` | Cambiada «acción y efecto» por una explicación del intercambio de información y otros usos. [DLE](https://dle.rae.es/comunicaci%C3%B3n) |
| ES | `desabrido` | Retirada la etiqueta «adjetivo» y explicados con palabras comunes los sentidos activos. [DLE](https://dle.rae.es/desabrido) |

## Lote 220

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abonar` | Sustituidas las etiquetas de infinitivo por usos directos y reescrito el ejemplo para el sentido de pagar. [DLE](https://dle.rae.es/abonar) |
| ES | `atizar` | Explicados los usos de avivar, golpear y comer o beber mucho; conservada la marca coloquial. [DLE](https://dle.rae.es/atizar) |
| ES | `anteojera` | Explicados con palabras comunes los sentidos de la pieza, la funda y la visión limitada. [DLE](https://dle.rae.es/anteojera) |
| ES | `desahogar` | Retirada la etiqueta de verbo y aclarados los sentidos de aliviar, expresarse y recuperarse. [DLE](https://dle.rae.es/desahogar) |
| ES | `descolgar` | Sustituidas las etiquetas gramaticales por ejemplos concretos de sus sentidos activos. [DLE](https://dle.rae.es/descolgar) |

## Lote 221

| Idioma | ID | Decisión |
|---|---|---|
| EN | `guarantee` | Simplificada la explicación de la garantía de un producto y de la deuda que otra persona respalda. [Cambridge](https://dictionary.cambridge.org/dictionary/english/guarantee) |
| EN | `plot` | Explicados con frases cortas los sentidos de historia, plan, terreno y marcar un lugar. [Cambridge](https://dictionary.cambridge.org/dictionary/english/plot) |
| EN | `shackle` | Cambiada la descripción técnica por las ideas de sujeción y restricción. [Cambridge](https://dictionary.cambridge.org/dictionary/english/shackle) |
| EN | `mortar` | Resumidos los sentidos de mezcla de obra, arma y cuenco. [Cambridge](https://dictionary.cambridge.org/dictionary/english/mortar) |
| EN | `pinch` | Sustituidas las etiquetas gramaticales por usos directos y explicado «at a pinch». [Cambridge](https://dictionary.cambridge.org/dictionary/english/pinch) |

## Lote 222

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comba` | Explicados directamente el juego, la cuerda y la forma curva; simplificados los sinónimos y alineados los ejemplos. [DLE](https://dle.rae.es/comba) |
| ES | `creacionismo` | Resumidos con palabras comunes los sentidos religioso y literario; revisados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/creacionismo) |
| ES | `adoptador` | Aclarados los usos para quien adopta una idea o a una persona; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/adoptador) |
| ES | `atrofiar` | Explicados los sentidos de reducir la función de un órgano y debilitar una capacidad. [DLE](https://dle.rae.es/atrofiar) |
| ES | `contera` | Explicado el protector de un extremo con palabras comunes y resumidos otros sentidos. [DLE](https://dle.rae.es/contera) |

## Lote 223

| Idioma | ID | Decisión |
|---|---|---|
| ES | `incurso` | Reemplazadas las expresiones imprecisas por un uso legal más claro y revisados los sinónimos. [DLE](https://dle.rae.es/incurso) |
| ES | `instancia` | Retirada la idea de que siempre es un formulario; explicada como escrito para presentar una petición. [DLE](https://dle.rae.es/instancia) |
| ES | `compulsar` | Cambiada la explicación coloquial por la comparación de una copia con el original. [DLE](https://dle.rae.es/compulsar) |
| ES | `apostilla` | Precisado que certifica la firma de un documento público para usarlo en otro país; corregida la referencia a un simple sello. [HCCH](https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille) |
| ES | `silencio-administrativo` | Aclarado que la ley determina si la falta de respuesta se entiende como aceptación o rechazo. [DLE](https://dle.rae.es/silencio), [Administración](https://administracion.gob.es/informacion/ayudame/glosario) |

## Lote 224

| Idioma | ID | Decisión |
|---|---|---|
| ES | `fehaciente` | Cambiado el sinónimo poco claro por «fiable» y conservada la idea de prueba clara. [DLE](https://dle.rae.es/fehaciente) |
| ES | `cautelar` | Explicado como algo que previene un daño; aclarado su uso mientras se decide un caso. [DLE](https://dle.rae.es/cautelar) |
| ES | `usufructo` | Aclarados el uso, los beneficios y el deber de cuidar un bien ajeno. [DLE](https://dle.rae.es/usufructo) |
| ES | `litigio` | Sustituido «conflicto de intereses» por una disputa legal y retirado «causa legal». [DLE](https://dle.rae.es/litigio) |
| ES | `afasia` | Explicado como un problema del lenguaje que puede afectar habla, comprensión, lectura y escritura; retirado «pérdida del habla». [MedlinePlus](https://medlineplus.gov/spanish/aphasia.html) |

## Lote 225

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cefalea` | Confirmada la definición directa «Dolor de cabeza» y el ejemplo con «dolor de cabeza». [DLE](https://dle.rae.es/cefalea) |
| ES | `disnea` | Conservada la definición clara y retirado «dificultad respiratoria» por ser menos común que «falta de aire». [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003075.htm) |
| ES | `disfagia` | Conservada «dificultad para tragar» y retirado «deglución»; simplificado el ejemplo. [MedlinePlus](https://medlineplus.gov/spanish/pruebas-de-laboratorio/pruebas-de-disfagia/) |
| ES | `edema` | Sustituido «tejidos» por una explicación breve de la hinchazón por líquido acumulado. [MedlinePlus](https://medlineplus.gov/spanish/edema.html) |
| ES | `bradicardia` | Alineado el ejemplo alternativo con el sinónimo «latido lento del corazón». [MedlinePlus](https://www.medlineplus.gov/spanish/ency/article/007856.htm) |

## Lote 226

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cianosis` | Conservados el cambio de color y las causas posibles, sin afirmar que siempre falte oxígeno. [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003215.htm) |
| ES | `astenia` | Retirada la duración arbitraria de «varios días» y aclarada la falta de fuerza y energía. [DLE](https://dle.rae.es/astenia) |
| ES | `disuria` | Retirada «micción dolorosa» y conservadas las expresiones comunes «dolor» o «dificultad al orinar». [DLE](https://dle.rae.es/disuria), [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003145.htm) |
| ES | `eritema` | Simplificada la descripción a que la piel se pone roja y cambiado «cutáneo» por «de la piel». [DLE](https://dle.rae.es/eritema) |
| ES | `dermatitis` | Reemplazada la frase poco natural «sale rojez» por irritación, picor y enrojecimiento. [DLE](https://dle.rae.es/dermatitis), [MedlinePlus](https://medlineplus.gov/spanish/rashes.html) |

## Lote 227

| Idioma | ID | Decisión |
|---|---|---|
| ES | `artrosis` | Explicado el desgaste de la capa que protege los huesos con palabras comunes; conservados sus posibles efectos. [MedlinePlus](https://medlineplus.gov/spanish/osteoarthritis.html) |
| ES | `artritis` | Explicada como inflamación de una o varias articulaciones; los síntomas se presentan como posibles. [MedlinePlus](https://medlineplus.gov/spanish/ency/article/001243.htm) |
| ES | `biopsia` | Explicada como una prueba que toma y analiza una muestra; cambiado «prueba de tejido» por «toma de una muestra» y simplificado el ejemplo alternativo. [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003416.htm) |
| ES | `luxacion` | Sustituida «desplazamiento» por una explicación directa de que los huesos salen de su sitio; retirado el sinónimo técnico «desplazamiento articular». [MedlinePlus](https://medlineplus.gov/spanish/dislocations.html) |
| ES | `ambulatorio` | Aclarado que no requiere quedarse en el hospital y cambiado «sin ingreso» por una expresión más clara; matizado el regreso a casa. [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002935.htm) |

## Lote 228

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agur` | Sustituida la etiqueta «interjección» por el uso directo de la palabra al despedirse. [DLE](https://dle.rae.es/agur) |
| ES | `aho` | Corregido «saludo» por el uso antiguo para llamar a alguien desde lejos. [DLE](https://dle.rae.es/ah%C3%B3) |
| ES | `aliron` | Explicados directamente sus dos sentidos; retirado «victoria» como sinónimo y alineado el ejemplo con «grito de celebración». [DLE](https://dle.rae.es/alir%C3%B3n) |
| ES | `alon` | Simplificados los tres sentidos y conservado el uso antiguo para pedir que alguien cambie de sitio o tarea. [DLE](https://dle.rae.es/al%C3%B3n) |
| ES | `andropausia` | Sustituida «término coloquial» por una explicación sencilla de la bajada de testosterona y los cambios físicos; aclarado que no equivale a la menopausia. [DLE](https://dle.rae.es/andropausia), [MedlinePlus](https://medlineplus.gov/spanish/ency/patientinstructions/000722.htm) |

## Lote 229

| Idioma | ID | Decisión |
|---|---|---|
| ES | `caracho` | Sustituida la etiqueta gramatical por una explicación directa; conservado el uso informal en palabras comunes. [DLE](https://dle.rae.es/caracho) |
| ES | `carape` | Cambiados «interjección eufemística» por «palabra suave» y simplificados los usos; revisados los sinónimos. [DLE](https://dle.rae.es/carape) |
| ES | `chite` | Explicada como palabra antigua para pedir silencio y alineado el ejemplo con un sinónimo claro. [DLE](https://dle.rae.es/chite) |
| ES | `chito` | Simplificada la explicación y conservado el uso regional para llamar o detener animales. [DLE](https://dle.rae.es/chito) |
| ES | `chiton` | Explicados directamente los dos usos: pedir silencio o recomendarlo para evitar un peligro. [DLE](https://dle.rae.es/chit%C3%B3n) |

## Lote 230

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ascua` | Sustituida la descripción técnica por palabras comunes y separado el uso plural para expresar dolor o sorpresa. [DLE](https://dle.rae.es/ascua) |
| ES | `clo` | Explicado como el sonido de una gallina y sustituido «cloqueo» por la variante «cloc». [DLE](https://dle.rae.es/clo) |
| ES | `cloc` | Explicada su relación con «clo» en dos frases directas y sencillas. [DLE](https://dle.rae.es/cloc) |
| ES | `corcholis` | Cambiada la etiqueta «interjección» por el uso directo; «palabra suave» conserva el matiz eufemístico. [DLE](https://dle.rae.es/c%C3%B3rcholis) |
| ES | `jolines` | Sustituida la etiqueta gramatical por una explicación directa; conservados el uso informal y la marca de España. [DLE](https://dle.rae.es/jolines) |

## Lote 231

| Idioma | ID | Decisión |
|---|---|---|
| ES | `mecachis` | Cambiada «interjección coloquial y eufemística» por una explicación directa que conserva el tono suave e informal. [DLE](https://dle.rae.es/mecachis) |
| ES | `chist` | Sustituida «interjección» por una explicación directa de sus usos para llamar a alguien o pedir silencio. [DLE](https://dle.rae.es/chist), [chis](https://dle.rae.es/chis) |
| ES | `ayayay` | Simplificada la etiqueta gramatical y mantenidos el dolor, la pena y la sorpresa. [DLE](https://dle.rae.es/ayayay) |
| ES | `diantre-2` | Sustituido «interjección coloquial» por palabras comunes y retirado «demonios» como sinónimo por su tono más fuerte. [DLE](https://dle.rae.es/diantre) |
| ES | `pucha-2` | Simplificada la definición y retirado el sinónimo genérico «expresión de disgusto»; aclarado el ejemplo. [DLE](https://dle.rae.es/pucha) |

## Lote 232

| Idioma | ID | Decisión |
|---|---|---|
| ES | `dominicanismo` | Aclarada con palabras directas la relación entre la palabra y el español de República Dominicana. [DLE](https://dle.rae.es/dominicanismo) |
| ES | `fanfarroneria` | Sustituida «forma de hablar o actuar de quien presume con arrogancia» por una acción directa; reemplazados sinónimos menos comunes. [DLE](https://dle.rae.es/fanfarroner%C3%ADa) |
| ES | `hispanismo` | Cambiado «giro» por «palabra o expresión» y aclarados dos sentidos con frases cortas. [DLE](https://dle.rae.es/hispanismo) |
| ES | `jerigonza` | Simplificada a lenguaje propio de un grupo o difícil de entender; aclarado el ejemplo. [DLE](https://dle.rae.es/jerigonza) |
| ES | `mejicanismo` | Sustituida la frase «palabra o forma de hablar propia» por una explicación directa del español de México. [DLE](https://dle.rae.es/mexicanismo) |

## Lote 233

| Idioma | ID | Decisión |
|---|---|---|
| ES | `metonimia` | Reemplazada la explicación indirecta por una descripción directa y un sinónimo formado con palabras comunes. [DLE](https://dle.rae.es/metonimia) |
| ES | `mordacidad` | Explicada con palabras sencillas la burla que puede hacer daño; simplificado el sinónimo y el ejemplo. [DLE](https://dle.rae.es/mordacidad) |
| ES | `perendeca` | Reemplazada la etiqueta «coloquial y despectiva» por dos frases claras que explican el sentido y el tono ofensivo. [DLE](https://dle.rae.es/perendeca) |
| ES | `salve` | Cambiada «interjección literaria» por el uso directo y conservado el contexto de los textos literarios. [DLE](https://dle.rae.es/salve) |
| ES | `andalucismo` | Precisado que es una palabra o rasgo del español de Andalucía; alineado el sinónimo con el ejemplo del seseo. [DLE](https://dle.rae.es/andalucismo) |

## Lote 234

| Idioma | ID | Decisión |
|---|---|---|
| ES | `pche` | Sustituida la categoría «interjección» por una explicación directa de la indiferencia o falta de opinión. [DLE](https://dle.rae.es/pche) |
| ES | `opa-interjection` | Explicado directamente el uso para animar o pedir que algo se levante; actualizado el ejemplo con «aúpa». [DLE](https://dle.rae.es/opa) |
| ES | `pajolero-intensifier` | Reemplazada la etiqueta «palabra coloquial» por una explicación sencilla de cómo expresa enfado o cariño. [DLE](https://dle.rae.es/pajolero) |
| ES | `chis-call-someone` | Sustituida «interjección» por el uso directo: llamar a alguien. [DLE](https://dle.rae.es/chis) |
| ES | `chis-ask-for-silence` | Sustituida «interjección coloquial» por el uso directo y naturalizado el ejemplo del sinónimo. [DLE](https://dle.rae.es/chis) |

## Lote 235

| Idioma | ID | Decisión |
|---|---|---|
| ES | `anglicismo` | Sustituidos «giro» y «modo de hablar» por dos sentidos directos: palabra o expresión inglesa y su uso en otra lengua. [DLE](https://dle.rae.es/anglicismo) |
| ES | `arabismo` | Explicados con palabras comunes los sentidos de palabra o expresión árabe propia o usada en otra lengua. [DLE](https://dle.rae.es/arabismo) |
| ES | `culteranismo` | Acortada la definición y reemplazados «cultismos» y «alusiones eruditas» por palabras y frases poco comunes o complejas. [DLE](https://dle.rae.es/culteranismo) |
| ES | `mimesis-2` | Cambiada «forma de hablar» por «cómo habla» y simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/m%C3%ADmesis) |
| ES | `revestir-embellish-writing` | Explicado directamente el sentido de añadir adornos a un escrito; conservado el ejemplo con metáforas. [DLE](https://dle.rae.es/revestir) |

## Lote 236

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuti` | Sustituido «interjección» por la explicación directa del sonido repetido para llamar a los cerdos. [Wikcionario](https://es.wiktionary.org/wiki/cut%C3%AD) |
| ES | `jesucristo` | Simplificada la definición de la figura religiosa y cambiada «interjección» por el uso para mostrar sorpresa o enfado. [Castellano Actual, Universidad de Piura](https://www.udep.edu.pe/castellanoactual/dios-mio/) |
| ES | `round3369-lisura-sincerity` | Reemplazada «forma de hablar o actuar» por los sentidos directos de sinceridad y sencillez. [DLE](https://dle.rae.es/lisura) |
| ES | `mistica-3` | Sustituida «expresión literaria de una experiencia» por una explicación más directa de la escritura espiritual. [DLE](https://dle.rae.es/m%C3%ADstica) |
| ES | `refinar-3` | Reemplazada «forma de hablar» por acciones concretas y cambiado el sinónimo «pulir» por «mejorar». [DLE](https://dle.rae.es/refinar) |

## Lote 237

| Idioma | ID | Decisión |
|---|---|---|
| EN | `hallelujah` | Reemplazada «interjection or noun» por el uso directo: alabar o dar gracias a Dios. [Merriam-Webster](https://www.merriam-webster.com/dictionary/hallelujah) |
| EN | `jesus-christ` | Cambiada «expression used to show» por el efecto directo de la exclamación. [Castellano Actual, Universidad de Piura](https://www.udep.edu.pe/castellanoactual/dios-mio/) |
| EN | `girl-2` | Sustituida «informal term for» por el significado directo y una nota de uso sencilla. [Cambridge Dictionary](https://www.merriam-webster.com/dictionary/girl) |
| EN | `shrink-7` | Reemplazada «informal term for» por «psychiatrist» y una nota breve sobre el uso casual. [Merriam-Webster](https://www.merriam-webster.com/dictionary/shrink) |
| EN | `pasting` | Reemplazados «the act of» e «informal term» por dos sentidos directos en frases breves. [Merriam-Webster](https://www.merriam-webster.com/dictionary/pasting) |

## Lote 238

| Idioma | ID | Decisión |
|---|---|---|
| EN | `wokeism` | Reemplazada «informal term for» por una descripción directa y conservado que suele usarse para desacreditar esas ideas. [Collins](https://www.collinsdictionary.com/us/dictionary/english/wokeism) |
| EN | `ick` | Cambiada «exclamation used to show» por una frase directa sobre expresar disgusto. [Merriam-Webster](https://www.merriam-webster.com/dictionary/ick) |
| EN | `the-deuce` | Sustituida «way of saying» por el sentido directo y una explicación breve del uso. [Merriam-Webster](https://www.merriam-webster.com/dictionary/deuce) |
| EN | `honorific-2` | Reemplazada «word or form used to show» por un título o terminación que indica respeto. [Merriam-Webster](https://www.merriam-webster.com/dictionary/honorific) |
| EN | `shrapnel-british-small-change-1382` | Cambiada «British informal term for» por el significado directo y un ejemplo cotidiano con monedas. [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/shrapnel) |

## Lote 239

| Idioma | ID | Decisión |
|---|---|---|
| EN | `pass-away` | Cambiada «a polite or softened way of saying» por el sentido directo y conservado el tono amable. [Merriam-Webster](https://www.merriam-webster.com/dictionary/pass%20away) |
| EN | `yup` | Sustituida «informal way to say» por «yes, said casually». [Merriam-Webster](https://www.merriam-webster.com/dictionary/yup) |
| EN | `ibidem` | Reemplazado «used to show» por una explicación directa de la referencia a la cita anterior. [Merriam-Webster](https://www.merriam-webster.com/dictionary/ibidem) |
| EN | `good-10` | Cambiado «used to show approval» por una frase directa: se dice cuando se aprueba o acepta algo. [Merriam-Webster](https://www.merriam-webster.com/dictionary/good) |
| EN | `round2372-lamb-affection` | Sustituida «a loving word» por el sentido directo de afecto o compasión; alineado el sinónimo del ejemplo. [Merriam-Webster](https://www.merriam-webster.com/dictionary/lamb) |

## Lote 240

| Idioma | ID | Decisión |
|---|---|---|
| ES | `caracho` | Sustituida la explicación metalingüística por el uso directo de la interjección. [DLE](https://dle.rae.es/caracho) |
| ES | `carape` | Explicado directamente el sentido y conservado que es una expresión suave. [DLE](https://dle.rae.es/carape) |
| ES | `chito` | Reemplazada la etiqueta por el sentido directo; conservada la nota regional de uso. [DLE](https://dle.rae.es/chito) |
| ES | `din` | Cambiada la etiqueta gramatical por una explicación concreta del sonido. [DLE](https://dle.rae.es/din) |
| ES | `demontre` | Explicado directamente el uso y conservado que es una expresión suave. [DLE](https://dle.rae.es/demontre) |

## Lote 241

| Idioma | ID | Decisión |
|---|---|---|
| ES | `archiperres` | Sustituida la paráfrasis larga por una explicación sencilla de los objetos; conservado el uso informal. [DLE](https://dle.rae.es/archiperres) |
| ES | `comilona` | Simplificada la definición con palabras de uso común. [DLE](https://dle.rae.es/comilona) |
| ES | `deshambrido` | Reemplazadas las palabras menos comunes por una explicación directa. [DLE](https://dle.rae.es/deshambrido) |
| ES | `cincuenton` | Simplificado el sentido y añadido el sinónimo «cincuagenario» a la ficha para que coincida con el ejemplo. [DLE](https://dle.rae.es/cincuent%C3%B3n) |
| ES | `feten` | Simplificada la definición y conservado el tono informal en palabras comunes. [DLE](https://dle.rae.es/fet%C3%A9n) |

## Lote 242

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agarrafar` | Sustituida la explicación técnica por el sentido directo. [Tesoro histórico de la RAE-ASALE](https://temporalweb.asale.org/tdhle/agarrafar) |
| ES | `agibilibus` | Simplificada la definición y ordenados los sinónimos para que el primero coincida con el ejemplo. [DLE](https://dle.rae.es/agib%C3%ADlibus) |
| ES | `agilibus` | Simplificada la definición y quitada una referencia circular. [DLE](https://dle.rae.es/ag%C3%ADlibus) |
| ES | `apechugar` | Explicado el sentido con palabras comunes y alineado el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/apechugar) |
| ES | `apencar` | Simplificado el sentido con una explicación directa. [DLE](https://dle.rae.es/apencar) |

## Lote 243

| Idioma | ID | Decisión |
|---|---|---|
| ES | `burriciego` | Sustituida la categoría gramatical por el sentido directo; conservado que la palabra puede sonar ofensiva. [DLE](https://dle.rae.es/burriciego) |
| ES | `camandulero` | Explicados los sentidos con palabras comunes y conservado el tono coloquial. [DLE](https://dle.rae.es/camandulero) |
| ES | `cambalachar` | Reemplazada la categoría gramatical por los sentidos directos y alineado el primer sinónimo con su ejemplo. [DLE](https://dle.rae.es/cambalachar) |
| ES | `canijo` | Separados los sentidos de tamaño y debilidad; alineado «enclenque» con el ejemplo. [DLE](https://dle.rae.es/canijo) |
| ES | `catacaldos` | Reemplazada la categoría gramatical por una descripción directa de la persona. [DLE](https://dle.rae.es/catacaldos) |

## Lote 244

| Idioma | ID | Decisión |
|---|---|---|
| ES | `calientapollas` | Sustituida la etiqueta metalingüística por el sentido directo; conservado que es un insulto vulgar. [DLE](https://dle.rae.es/calientapollas) |
| ES | `calzonazos` | Quitadas las categorías gramaticales y explicado el sentido con palabras comunes; conservado que es un insulto coloquial. [DLE](https://dle.rae.es/calzonazos) |
| ES | `canear` | Eliminada la categoría gramatical y dejado el sentido directo, sin repetir el contexto del ejemplo. [DLE](https://dle.rae.es/ca%C3%B1ear) |
| ES | `capitoste` | Sustituida la categoría gramatical por el significado directo; conservado el tono despectivo con una nota sencilla y priorizado «mandamás» como sinónimo del ejemplo. [DLE](https://dle.rae.es/capitoste) |
| ES | `caprichudo` | Reemplazadas la categoría gramatical y la paráfrasis por «Que actúa según sus caprichos»; alineado el primer sinónimo con su ejemplo. [DLE](https://dle.rae.es/caprichudo) |

## Lote 245

| Idioma | ID | Decisión |
|---|---|---|
| ES | `amiguete` | Sustituida la abreviatura gramatical por una explicación directa; conservado que puede decirse con desprecio y alineado «conocido» con el ejemplo. [DLE](https://dle.rae.es/amiguete) |
| ES | `arrabalero` | Reemplazado «arrabal» por «barrio de las afueras» y «zafio» por «grosero»; explicados los dos sentidos. [DLE](https://dle.rae.es/arrabalero) |
| ES | `cantamananas` | Sustituidas las etiquetas y palabras menos comunes por una explicación directa; simplificado el sinónimo del ejemplo. [DLE](https://dle.rae.es/cantama%C3%B1anas) |
| ES | `discursear` | Reemplazada la etiqueta gramatical y la paráfrasis por «Dar discursos»; actualizado el ejemplo con una situación clara. [DLE](https://dle.rae.es/discursear) |
| ES | `round2358-enjabonar-flatter` | Eliminada «Coloquial» como etiqueta inicial; explicado el sentido con palabras comunes y alineado el ejemplo con «decir cosas buenas». [DLE](https://dle.rae.es/enjabonar) |

## Lote 246

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alipori` | Sustituida «Coloq.» por una explicación directa de la vergüenza que se siente por otra persona. [DLE](https://dle.rae.es/alipori) |
| ES | `amigacho` | Reemplazada la abreviatura gramatical por una explicación sencilla; conservado que puede decirse con desprecio. [DLE](https://dle.rae.es/amigacho) |
| ES | `amigote` | Simplificada la definición y explicado el matiz despectivo con palabras comunes. [DLE](https://dle.rae.es/amigote) |
| ES | `amiguero` | Sustituidas las etiquetas por los dos sentidos directos; conservada la información regional de forma breve. [DLE](https://dle.rae.es/amiguero) |
| ES | `amonarse` | Quitadas las abreviaturas y recogidos en frases breves los sentidos de emborracharse y sentirse molesto. [DLE](https://dle.rae.es/amonarse) |

## Lote 247

| Idioma | ID | Decisión |
|---|---|---|
| EN | `halitosis` | Simplificada la definición a «bad breath» y alineado el ejemplo con el sinónimo. [Merriam-Webster](https://www.merriam-webster.com/dictionary/halitosis) |
| EN | `grippe` | Conservado que es una palabra antigua y explicado el sentido como «flu»; actualizado el ejemplo. [Merriam-Webster](https://www.merriam-webster.com/dictionary/grippe) |
| EN | `although` | Sustituida la explicación gramatical por «even though» y un ejemplo de contraste cotidiano. [Merriam-Webster](https://www.merriam-webster.com/dictionary/although) |
| EN | `alms` | Explicado el sentido con palabras comunes y alineado el ejemplo con «gifts». [Merriam-Webster](https://www.merriam-webster.com/dictionary/alms) |
| EN | `womanizer` | Explicado el sentido con palabras comunes y conservado que se usa como insulto. [Merriam-Webster](https://www.merriam-webster.com/dictionary/womanizer) |

## Lote 248

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adir` | Simplificada la definición legal y cambiado el ejemplo por una situación sencilla de herencia. [DLE](https://dle.rae.es/adir) |
| ES | `apechusques` | Corregido el significado erróneo; explicado como «utensilios» y conservado que es regional. [DLE](https://dle.rae.es/apechusques) |
| ES | `aljofaina` | Sustituida «jofaina» por una explicación directa y alineado el ejemplo con «palangana». [DLE](https://dle.rae.es/aljofaina) |
| ES | `anadidura` | Explicados por separado el objeto añadido y el sentido de «por añadidura». [DLE](https://dle.rae.es/a%C3%B1adidura) |
| ES | `asenso` | Simplificado el sentido de acuerdo y explicado «dar asenso» con palabras comunes. [DLE](https://dle.rae.es/asenso) |

## Lote 249

| Idioma | ID | Decisión |
|---|---|---|
| ES | `calabazada` | Separados el golpe en la cabeza y la frase «darse de calabazadas», con palabras comunes. [DLE](https://dle.rae.es/calabazada) |
| ES | `calceta` | Simplificados los sentidos de media, tejido, labor de punto y antigua pieza para sujetar presos. [DLE](https://dle.rae.es/calceta) |
| ES | `campal` | Conservado el sentido antiguo y explicado su uso actual en «batalla campal». [DLE](https://dle.rae.es/campal) |
| ES | `carpetazo` | Simplificados los sentidos regional argentino y de «dar carpetazo»; corregidos sinónimo y ejemplo. [DLE](https://dle.rae.es/carpetazo) |
| ES | `circunloquio` | Reducida la definición a «rodeo de palabras» y actualizado el ejemplo con el sinónimo sencillo. [DLE](https://dle.rae.es/circunloquio) |

## Lote 250

| Idioma | ID | Decisión |
|---|---|---|
| ES | `calo` | Simplificada la profundidad del agua y explicado «hacer calo» con palabras comunes. [DLE](https://dle.rae.es/calo) |
| ES | `calzador` | Definido el objeto de forma directa y explicado «entrar con calzador» sin tecnicismos. [DLE](https://dle.rae.es/calzador) |
| ES | `candilon` | Simplificado el sentido de lámpara y explicado el uso antiguo con palabras breves. [DLE](https://dle.rae.es/candil%C3%B3n) |
| ES | `ceca` | Sustituida la descripción institucional por «lugar oficial donde se hacen monedas»; conservada la locución. [DLE](https://dle.rae.es/ceca) |
| ES | `contrapelo` | Quitada la etiqueta gramatical; explicados directamente el sentido del pelo y el figurado. [DLE](https://dle.rae.es/contrapelo) |

## Lote 251

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ansina` | Sustituida «Coloq. y desus.» por una explicación directa; conservado el uso rural y antiguo. [DLE](https://dle.rae.es/ansina) |
| ES | `anteojudo` | Explicado directamente quién usa la palabra; conservado que es despectiva y regional. [DLE](https://dle.rae.es/anteojudo) |
| ES | `antigualla` | Explicados los sentidos con palabras comunes y separadas las acepciones plurales y poco usadas. [DLE](https://dle.rae.es/antigualla) |
| ES | `arrumaco` | Cambiada la etiqueta «Coloq.» por una explicación directa de sus dos sentidos; corregido un sinónimo. [DLE](https://dle.rae.es/arrumaco) |
| ES | `asneria` | Sustituida «Coloq.» por los sentidos directos; actualizado el ejemplo para mostrar el primero. [DLE](https://dle.rae.es/asner%C3%ADa) |

## Lote 252

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alimania` | Sustituida la remisión «alimaña» por una explicación sencilla del animal dañino. [DLE](https://dle.rae.es/alimania) |
| ES | `alimara` | Explicada la señal de humo con palabras comunes; conservado cómo se hacía. [DLE](https://dle.rae.es/alimara) |
| ES | `alimpiar` | Quitada la abreviatura y explicado directamente que es una forma antigua de «limpiar». [DLE](https://dle.rae.es/alimpiar) |
| ES | `animalias` | Sustituidos «sufragios» y «exequias» por «rezos y ceremonias por una persona muerta». [DLE](https://dle.rae.es/animalias) |
| ES | `alioj` | Quitada la definición técnica sobre la piedra; explicado directamente como «mármol». [DLE](https://dle.rae.es/alioj) |

## Lote 253

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alimental` | Convertida «Desus.» en «palabra antigua» y quitada la repetición de «alimentar». [DLE](https://dle.rae.es/alimental) |
| ES | `alimpiador` | Explicado como persona o cosa que limpia; conservado que es una palabra antigua. [DLE](https://dle.rae.es/alimpiador) |
| ES | `alinoso` | Explicados por separado los dos sentidos de «aliñoso» con palabras comunes. [DLE](https://dle.rae.es/ali%C3%B1oso) |
| ES | `alisadura` | Explicado qué es alisar y qué restos nombra en plural; conservado que es poco usado. [DLE](https://dle.rae.es/alisadura) |
| ES | `alivioso` | Explicado como algo que alivia una molestia; simplificado el primer sinónimo y el ejemplo. [DLE](https://dle.rae.es/alivioso) |

## Lote 254

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alizace` | Sustituida «Desus.» y la expresión técnica «zanja de cimentación» por una explicación concreta. [DLE](https://dle.rae.es/alizace) |
| ES | `anivelar` | Explicados los dos sentidos con palabras comunes; conservado que es una forma antigua. [DLE](https://dle.rae.es/anivelar) |
| ES | `antiquismo` | Explicada la remisión «arcaísmo» con una definición sencilla. [DLE](https://dle.rae.es/antiquismo) |
| ES | `asayar` | Sustituida «experimentar» por «probar algo y ver qué resultado da»; conservado el uso antiguo. [DLE](https://dle.rae.es/asayar) |
| ES | `asconder` | Cambiada la marca antigua por el uso de Burgos; explicada también la forma pronominal. [DLE](https://dle.rae.es/asconder) |

## Lote 255

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ascoroso` | Explicado directamente como algo que da asco; conservado que es una forma antigua. [DLE](https://dle.rae.es/ascoroso) |
| ES | `asmar` | Explicados los tres sentidos antiguos con palabras comunes; renovados ejemplo y sinónimos. [DLE](https://dle.rae.es/asmar) |
| ES | `asnerizo` | Sustituido «arriero de asnos» por «quien guía burros»; conservado que es una palabra antigua. [DLE](https://dle.rae.es/asnerizo) |
| ES | `asobarcar` | Explicados los dos sentidos de «sobarcar» y conservado su uso antiguo y coloquial. [DLE](https://dle.rae.es/asobarcar), [sobarcar](https://dle.rae.es/sobarcar) |
| ES | `asutilar` | Explicado el sentido y el uso con «se» con palabras comunes. [DLE](https://dle.rae.es/asutilar), [sutilizar](https://dle.rae.es/sutilizar) |

## Lote 256

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atabacado` | Explicados directamente el color y su uso para describir algo de ese color. [DLE](https://dle.rae.es/atabacado) |
| ES | `atabalear` | Sustituida la referencia a los atabales por golpes de patas o dedos. [DLE](https://dle.rae.es/atabalear) |
| ES | `atabanado` | Explicado el patrón del pelo del caballo con palabras comunes; ajustado el sinónimo. [DLE](https://dle.rae.es/atabanado) |
| ES | `atal` | Sustituida la marca antigua y explicada la palabra con un uso directo. [DLE](https://dle.rae.es/atal) |
| ES | `atapar` | Cambiada la abreviatura antigua por una explicación directa y sencilla. [DLE](https://dle.rae.es/atapar) |

## Lote 257

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atarantado` | Simplificados los sentidos y conservado el uso informal. [DLE](https://dle.rae.es/atarantado) |
| ES | `atarantar` | Explicado el sentido y el uso con «se» con palabras comunes. [DLE](https://dle.rae.es/atarantar) |
| ES | `atarragar` | Recuperados el sentido regional y el uso antiguo; corregida la capa de sinónimos. [DLE](https://dle.rae.es/atarragar) |
| ES | `atarugar` | Sustituidos los términos técnicos por «unir con clavijas» y «tapar agujeros». [DLE](https://dle.rae.es/atarugar) |
| ES | `ataviar` | Sustituida la explicación gramatical por dos sentidos directos; ordenado el sinónimo. [DLE](https://dle.rae.es/ataviar) |

## Lote 258

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atener` | Simplificados los sentidos actuales y antiguos en dos frases directas. [DLE](https://dle.rae.es/atener) |
| ES | `atenuar` | Sustituidos «tenue» y «sutil» por «menos intenso» y «más fino». [DLE](https://dle.rae.es/atenuar) |
| ES | `aterir` | Explicado el efecto del frío y el uso con «se» con palabras comunes. [DLE](https://dle.rae.es/aterir) |
| ES | `atigrado` | Cambiada la etiqueta «dicho de» por una descripción directa de las rayas. [DLE](https://dle.rae.es/atigrado) |
| ES | `atiplado` | Sustituida la explicación sobre «tono elevado» por «tono alto». [DLE](https://dle.rae.es/atiplado) |

## Lote 259

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atiriciarse` | Explicada la enfermedad con una frase común sobre la piel y los ojos. [DLE](https://dle.rae.es/atiriciarse), [ictericia](https://dle.rae.es/ictericia) |
| ES | `atisbadura` | Sustituida la remisión circular por una explicación breve de la mirada. [DLE](https://dle.rae.es/atisbadura), [atisbar](https://dle.rae.es/atisbar) |
| ES | `atizacandiles` | Sustituidos «metomentodo» y «desus.» por una explicación directa. [DLE](https://dle.rae.es/atizacandiles) |
| ES | `atollar` | Explicados los sentidos costarricenses y los de atascarse con palabras comunes. [DLE](https://dle.rae.es/atollar) |
| ES | `atolondrar` | Sustituida la nota sobre «pronominal» por una explicación directa. [DLE](https://dle.rae.es/atolondrar) |

## Lote 260

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atono` | Cambiada la abreviatura fonética por una explicación directa de cómo suena. [DLE: átono](https://dle.rae.es/%C3%A1tono) |
| ES | `atontar` | Simplificados los sentidos y el uso con «se». [DLE](https://dle.rae.es/atontar) |
| ES | `atorar` | Sustituida la nota gramatical por los dos usos explicados directamente. [DLE](https://dle.rae.es/atorar) |
| ES | `atordecer` | Convertida la marca «desus.» en «palabra antigua»; explicado también el uso con «se». [DLE](https://dle.rae.es/atordecer) |
| ES | `atortolar` | Simplificada la etiqueta coloquial y explicado el sentido poco usado con palabras comunes. [DLE](https://dle.rae.es/atortolar) |
| EN | `pith`, `reincarnate`, `seductive`, `guinea-pig` | Se acortan y separan los sentidos físicos y figurados, se sustituyen palabras menos comunes en las rutas y se alinean los ejemplos con sinónimos claros. Se documentan 18 rutas difíciles, técnicas o imprecisas; no se excluyen entradas. Fuentes: [pith](https://dictionary.cambridge.org/dictionary/english/pith), [reincarnate](https://dictionary.cambridge.org/dictionary/english/reincarnate), [seductive](https://dictionary.cambridge.org/dictionary/english/seductive), [guinea pig](https://dictionary.cambridge.org/dictionary/learner-english/guinea-pig). |

## Lote 261

| Idioma | ID | Decisión |
|---|---|---|
| ES | `atoxicar` | Sustituida la abreviatura y la nota gramatical por los dos usos explicados directamente. [DLE](https://dle.rae.es/atoxicar) |
| ES | `atragantar` | Simplificados los cuatro sentidos y actualizado el ejemplo para que muestre el ahogo por comida. [DLE](https://dle.rae.es/atragantar) |
| ES | `atraillar` | Explicada la traílla como una correa usada para cazar y aclarados los otros sentidos. [DLE](https://dle.rae.es/atraillar) |
| ES | `atramentoso` | Sustituida «tener la propiedad» por «poder» y aclarada la marca de uso antiguo. [DLE](https://dle.rae.es/atramentoso) |
| ES | `atravesano` | Definida con palabras comunes según la remisión actual a «travesaño». [DLE: atravesaño](https://dle.rae.es/atravesa%C3%B1o), [travesaño](https://dle.rae.es/travesa%C3%B1o) |
| EN | `insemination`, `smear`, `spark-plug`, `celluloid` | Se simplifican cuatro definiciones largas y se separan los sentidos médicos, físicos, figurados y regionales. Los ejemplos muestran la ficha y su sinónimo en contexto; se documentan 13 rutas técnicas, confusas o demasiado generales. No se excluyen entradas. Fuentes: [insemination](https://dictionary.cambridge.org/dictionary/english/insemination), [smear](https://dictionary.cambridge.org/dictionary/english/smear), [spark plug](https://dictionary.cambridge.org/dictionary/english/spark-plug), [celluloid](https://dictionary.cambridge.org/dictionary/english/celluloid). |

## Lote 262

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abaritonado` | Sustituida la explicación sobre el timbre por una descripción directa de la voz y el sonido; simplificado el sinónimo. [DLE](https://dle.rae.es/abaritonado) |
| ES | `abatanado` | Explicados los sentidos de sustantivo y adjetivo sin remitir al participio ni a «abatanar». [DLE](https://dle.rae.es/abatanado) |
| ES | `abductor` | Cambiados «eje» y «abducción» por una explicación del movimiento; simplificado el sinónimo. [DLE](https://dle.rae.es/abductor) |
| ES | `abigarrar` | Sustituidos «heterogéneas» y «sin concierto» por «distintas» y «sin orden». [DLE](https://dle.rae.es/abigarrar) |
| ES | `abiotico` | Sustituida la etiqueta «dicho de» y mejorado el ejemplo con «sin vida». [DLE: abiótico](https://dle.rae.es/abi%C3%B3tico) |
| EN | `gulf`, `germinate`, `inseminate`, `oasis` | Se explican con palabras comunes los sentidos físicos y figurados, se conserva la diferencia entre introducir semen y fecundar, y se sustituyen rutas técnicas, raras o poco precisas. Se documentan 20 cambios de rutas; no se excluyen entradas. Fuentes: [gulf](https://dictionary.cambridge.org/dictionary/english/gulf), [germinate](https://dictionary.cambridge.org/dictionary/english/germinate), [inseminate](https://dictionary.cambridge.org/dictionary/english/inseminate), [oasis](https://dictionary.cambridge.org/dictionary/english/oasis). |

## Lote 263

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abocetado` | Sustituida la fórmula «dicho de» y explicado «boceto» como primer dibujo; simplificado el ejemplo. [DLE](https://dle.rae.es/abocetado) |
| ES | `abochornar` | Explicados los sentidos de vergüenza, calor y plantas con frases directas. [DLE](https://dle.rae.es/abochornar) |
| ES | `abohetado` | Sustituida la palabra poco común «abuhado» por «hinchado» en la definición y el ejemplo. [DLE](https://dle.rae.es/abohetado) |
| ES | `abollonar` | Cambiados «repujar» y «bollón» por «hacer relieves» y «echar yemas». [DLE](https://dle.rae.es/abollonar), [bollón](https://dle.rae.es/boll%C3%B3n) |
| ES | `abotonar` | Resumidos los usos de la ropa, las plantas y los huevos con palabras comunes. [DLE](https://dle.rae.es/abotonar) |
| EN | `sharpen`, `tarnish`, `airtight`, `take-by-storm` | Se separan los sentidos físicos y figurados con frases cortas, se sustituye la etiqueta de «verb phrase» por una explicación directa y se corrigen ejemplos para que suenen naturales. Se documentan 11 rutas técnicas, poco comunes o imprecisas; no se excluyen entradas. Fuentes: [sharpen](https://dictionary.cambridge.org/dictionary/english/sharpen), [tarnish](https://dictionary.cambridge.org/dictionary/english/tarnish), [airtight](https://dictionary.cambridge.org/dictionary/english/airtight), [take by storm](https://dictionary.cambridge.org/dictionary/english/take-by-storm). |

## Lote 264

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abrasivo` | Explicados el desgaste y el pulido con palabras comunes; ordenado el sinónimo más claro. [DLE](https://dle.rae.es/abrasivo) |
| ES | `abridero` | Sustituida la etiqueta botánica y aclarados sus usos como adjetivo y como nombre de una fruta. [DLE](https://dle.rae.es/abridero) |
| ES | `achelense` | Explicado el período y las herramientas de dos caras; sustituidos «bifaz» y la fórmula «dicho de». [DLE](https://dle.rae.es/achelense), [bifaz](https://dle.rae.es/bifaz) |
| EN | `pedestrian`, `cement-3`, `fulcrum`, `stature` | Se separan las acepciones de persona que camina y algo aburrido, el uso físico y figurado de `cement`, el punto de apoyo de una palanca y los sentidos de altura y reputación de `stature`. Se documentan 10 rutas técnicas, poco comunes o fuera de sentido; no se excluyen entradas. Fuentes: [pedestrian](https://dictionary.cambridge.org/dictionary/english/pedestrian), [cement](https://dictionary.cambridge.org/dictionary/english/cement), [fulcrum](https://dictionary.cambridge.org/dictionary/english/fulcrum), [stature](https://dictionary.cambridge.org/dictionary/english/stature). |
| ES | `acribador` | Explicada la separación con una malla y cambiado el sinónimo por una frase directa. [DLE](https://dle.rae.es/acribador) |
| ES | `acuartillar` | Sustituido el término «cuartillas» por una explicación sencilla de cómo camina el caballo. [DLE](https://dle.rae.es/acuartillar) |

## Lote 265

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aculado` | Cambiada la explicación heráldica por una descripción de la postura del caballo. [DLE](https://dle.rae.es/aculado) |
| ES | `aculebrinado` | Explicado el rasgo principal del cañón con palabras comunes; el DLE no recoge esta forma. [Archivo Azcárate](https://archivo.vocabularioartistico.com/terminos/a/aculebrinado), [Museo del Ejército](https://ejercito.defensa.gob.es/museo/Galerias/documentos/MUSEO/FOLLETO_PIEZAS_SIGNIFICATIVAS.pdf) |
| ES | `acuoso` | Sustituida la etiqueta «dicho de» y aclarados los sentidos de las frutas y los líquidos. [DLE](https://dle.rae.es/acuoso) |
| ES | `acutangulo` | Sustituida la etiqueta geométrica por el límite de 90 grados; el nombre correcto es «acutángulo». [DLE](https://dle.rae.es/acut%C3%A1ngulo) |
| ES | `adimensional` | Explicado «sin dimensiones» con unidades de medida y un ejemplo de división. [DLE](https://dle.rae.es/adimensional) |

## Lote 266

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abofado-swollen` | Quitada la etiqueta «dicho de»; la definición nombra directamente la parte del cuerpo. [DLE](https://dle.rae.es/abofado) |
| ES | `abogador` | Explicado con palabras comunes el sentido actual y el antiguo oficio de una hermandad. [DLE](https://dle.rae.es/abogador) |
| ES | `abolengo` | Simplificados los sentidos de antepasados, linaje, origen y tradición. [DLE](https://dle.rae.es/abolengo) |
| ES | `abolsarse` | Separado el sentido general del uso de la pintura en techos y paredes. [DLE](https://dle.rae.es/abolsarse) |
| ES | `abonado` | Resumidos con lenguaje directo los sentidos adjetivos y sustantivos. [DLE](https://dle.rae.es/abonado) |

## Lote 267

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abocelado` | Explicada la forma redonda y saliente sin usar «bocel». [DLE](https://dle.rae.es/abocelado) |
| ES | `abomaso` | Cambiada la etiqueta zoológica por una descripción sencilla de su lugar en el estómago. [DLE](https://dle.rae.es/abomaso) |
| ES | `abombar` | Eliminada la frase metalingüística y separadas sus acepciones; se conserva el uso regional. [DLE](https://dle.rae.es/abombar) |
| ES | `abonador` | Aclarados los sentidos de quien responde por un fiador, quien abona la tierra y una barrena. [DLE](https://dle.rae.es/abonador) |
| ES | `abonanzar` | Sustituida la etiqueta «dicho del tiempo» por una explicación directa. [DLE](https://dle.rae.es/abonanzar) |

## Lote 268

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abaluartar` | Explicada la fortificación con baluartes como protección con muros salientes. [DLE](https://dle.rae.es/abaluartar), [baluarte](https://dle.rae.es/baluarte) |
| ES | `abarrancar` | Quitada la etiqueta «como pronominal» y explicados con claridad los usos del verbo. [DLE](https://dle.rae.es/abarrancar) |
| ES | `abastionar` | Explicada la defensa con bastiones como protección con salientes en las murallas. [DLE](https://dle.rae.es/abastionar), [bastión](https://dle.rae.es/basti%C3%B3n) |
| ES | `abatanar` | Sustituidos «batán» y «enfurtir» por una explicación sencilla del trabajo con telas. [DLE](https://dle.rae.es/abatanar) |
| ES | `abemolar` | Explicado el sentido musical con los signos que bajan una nota medio tono. [DLE](https://dle.rae.es/abemolar) |

## Lote 269

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abacial` | Reemplazada la construcción «perteneciente o relativo a» por una explicación directa. [DLE](https://dle.rae.es/abacial) |
| ES | `abadengo` | Explicado con palabras comunes que algo pertenece a un abad o una abadesa. [DLE](https://dle.rae.es/abadengo) |
| ES | `abanderar` | Simplificado el registro de barcos y la defensa de una causa. [DLE](https://dle.rae.es/abanderar) |
| ES | `abduccion` | Sustituido «plano medio» por una explicación del movimiento desde el centro del cuerpo. [DLE](https://dle.rae.es/abducci%C3%B3n) |
| ES | `abintestato` | Explicado el trámite judicial de herencia sin testamento con palabras comunes. [DLE](https://dle.rae.es/abintestato) |

## Lote 270

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abocardado` | Quitada la etiqueta «dicho de» y explicado con una trompeta como comparación. [DLE](https://dle.rae.es/abocardado) |
| ES | `abogadil` | Explicado el sentido y conservado el posible matiz despectivo y su excepción en Costa Rica. [DLE](https://dle.rae.es/abogadil) |
| ES | `abogadismo` | Expresado con palabras comunes el exceso de influencia de los abogados; el DLE no recoge esta voz. [DLE](https://dle.rae.es/abogadismo) |
| ES | `abismar` | Sustituida la etiqueta «como pronominal» por ejemplos directos de los sentidos. [DLE](https://dle.rae.es/abismar) |
| ES | `abjurar` | Eliminado el comentario gramatical y explicado el sentido en frases breves. [DLE](https://dle.rae.es/abjurar) |

## Lote 271

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abnegado` | Explicada la renuncia a los deseos con palabras comunes y una frase breve. [DLE](https://dle.rae.es/abnegado) |
| ES | `abocar` | Simplificados los sentidos de pasar contenido, acercar, terminar, reunirse y dedicarse. [DLE](https://dle.rae.es/abocar) |
| ES | `abocetar` | Sustituida la descripción larga por las acciones de dibujar y describir por encima. [DLE](https://dle.rae.es/abocetar) |
| ES | `abominar` | Explicados por separado el rechazo y la condena, sin comentario gramatical. [DLE](https://dle.rae.es/abominar) |
| ES | `abotonador` | Explicada la función del utensilio en una frase. El DLE no recoge esta voz. [DLE](https://dle.rae.es/abotonador) |

## Lote 272

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aborrecer` | Sustituida la fórmula «dicho de» por acciones directas; se conservan el rechazo y el abandono animal. [DLE](https://dle.rae.es/aborrecer) |
| ES | `abotagarse` | Explicado directamente el hinchamiento corporal. El sentido mental figura en una entrada separada. [DLE](https://dle.rae.es/abotagarse) |
| ES | `abotagarse-mental` | Revisada como ficha separada; se conserva porque su segunda parte explica el sentido con palabras comunes. [DLE](https://dle.rae.es/abotagarse) |
| ES | `abrasar` | Agrupados sus sentidos en dos frases breves con palabras comunes. [DLE](https://dle.rae.es/abrasar) |
| ES | `acumulativo` | Sustituida la definición circular por una explicación de sumar resultados y cantidades. [DLE](https://dle.rae.es/acumulativo) |
| ES | `adiposo` | Sustituida «perteneciente o relativo» por una explicación directa sobre la grasa. [DLE](https://dle.rae.es/adiposo) |

## Lote 273

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acrobatico` | Sustituida la definición repetitiva por una explicación directa de sus movimientos y ejercicios. [DLE](https://dle.rae.es/acrob%C3%A1tico) |
| ES | `acuarelistico` | Simplificada la definición, conservado su uso poco frecuente y sustituido el sinónimo circular por una frase clara. [DLE](https://dle.rae.es/acuarel%C3%ADstico) |
| ES | `acuntir` | Explicado el sentido con «ocurrir» y «pasar»; el ejemplo usa el sinónimo más común. [DLE](https://dle.rae.es/acuntir) |
| ES | `adamado` | Simplificada la definición; conservados los sentidos antiguos y despectivos con etiquetas claras. [DLE](https://dle.rae.es/adamado) |
| ES | `adamar` | Quitado el metalenguaje gramatical y separados los sentidos de cortejar, amar intensamente y enamorarse. [DLE](https://dle.rae.es/adamar) |

## Lote 274

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abrevador` | Explicadas directamente sus funciones para dar agua al ganado y como lugar donde bebe. [DLE](https://dle.rae.es/abrevador) |
| ES | `acuchillador` | Simplificados los sentidos de herir, manejar la espada y alisar suelos; ejemplo y primer sinónimo coinciden. [DLE](https://dle.rae.es/acuchillador) |
| ES | `adamarse` | Reescrita la fórmula gramatical con una explicación breve; conservados el uso poco frecuente y el sentido antiguo. [DLE](https://dle.rae.es/adamarse) |
| ES | `adamico` | Sustituida la definición circular por una explicación directa sobre Adán y sus descendientes. [DLE](https://dle.rae.es/ad%C3%A1mico) |
| ES | `adamita` | Explicada con palabras comunes la relación con el grupo religioso y sus ideas. [DLE](https://dle.rae.es/adamita), [adamismo](https://dle.rae.es/adamismo) |

## Lote 275

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adaptativo` | Quitada la fórmula «perteneciente o relativo»; se explica directamente el ajuste a cambios. [DLE](https://dle.rae.es/adaptativo) |
| ES | `adehesar` | Explicado el terreno con pastos y árboles; conservado el uso pronominal. [DLE](https://dle.rae.es/adehesar) |
| ES | `adenoideo` | Sustituida la referencia a la nasofaringe por una ubicación común: detrás de la nariz. [DLE](https://dle.rae.es/adenoideo), [MedlinePlus](https://medlineplus.gov/adenoids.html) |
| ES | `adenopatico` | Sustituida la fórmula gramatical por una explicación breve sobre los ganglios linfáticos. [DLE](https://dle.rae.es/adenop%C3%A1tico), [MedlinePlus](https://medlineplus.gov/ency/article/003097.htm) |
| ES | `adensar` | Quitada la fórmula gramatical y ordenados los sinónimos para que el ejemplo use el primero. [DLE](https://dle.rae.es/adensar) |

## Lote 276

| Idioma | ID | Decisión |
|---|---|---|
| ES | `admisible` | Simplificada la definición y conservada la diferencia entre poder valorar una prueba y demostrar que sea cierta. [DLE](https://dle.rae.es/admisible) |
| ES | `adquiriente` | Explicado como quien recibe un bien o derecho; se mantiene el caso de la compraventa. [DLE](https://dle.rae.es/adquiriente) |
| ES | `adulteracion` | Explicada como un cambio intencional; se mantienen sus posibles efectos y el uso para engañar. [DLE](https://dle.rae.es/adulteraci%C3%B3n) |
| ES | `adecuacion` | Sustituida la fórmula circular por «ajuste» y conservado el uso jurídico en palabras simples. [DLE](https://dle.rae.es/adecuaci%C3%B3n) |
| ES | `adenoides` | Sustituida la ubicación anatómica técnica por una descripción común y conservada su función. [MedlinePlus](https://medlineplus.gov/spanish/adenoids.html) |

## Lote 277

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adagial` | Quitada la etiqueta gramatical; explicado directamente como relativo a un dicho o proverbio. [DLE](https://dle.rae.es/adagial) |
| ES | `adamantino` | Explicado con palabras directas y conservado su uso sobre todo poético. [DLE](https://dle.rae.es/adamantino) |
| ES | `adaptabilidad` | Quitada la etiqueta gramatical y explicada como capacidad de ajustarse a cambios. [DLE](https://dle.rae.es/adaptabilidad) |
| ES | `adaptable` | Quitada la etiqueta gramatical; se explica directamente que algo puede ajustarse. [DLE](https://dle.rae.es/adaptable) |
| ES | `adaptador` | Explicados directamente los sentidos de dispositivo y de persona que adapta algo. [DLE](https://dle.rae.es/adaptador) |

## Lote 278

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adherencia` | Simplificados los sentidos de unión física y seguimiento del tratamiento acordado. [DLE](https://dle.rae.es/adherencia), [AHRQ](https://www.ahrq.gov/patient-safety/settings/hospital/red/toolkit/redtool5.html) |
| ES | `administracion-judicial` | Explicada como gestión bajo control judicial y conservado que no exige insolvencia. [DLE](https://dle.rae.es/administraci%C3%B3n) |
| ES | `adjudicatario` | Explicado como quien recibe un bien o contrato por decisión oficial; ejemplo y primer sinónimo coinciden. [DLE](https://dle.rae.es/adjudicatario) |
| ES | `adaptacion-curricular` | Sustituida la lista técnica por una explicación breve de los cambios para atender a un alumno. [DLE](https://dle.rae.es/adaptaci%C3%B3n), [Ministerio de Educación](https://www.educacionfpydeportes.gob.es/dam/jcr%3A7325e479-f83c-467d-9023-709e8817ad00/re35810.pdf) |
| ES | `adoptable` | Simplificada la definición y conservado que la adopción de una persona depende de la ley. [DLE](https://dle.rae.es/adoptable) |

## Lote 279

| Idioma | ID | Decisión |
|---|---|---|
| ES | `apechar` | Explicado directamente como cargar con algo no deseado; el primer sinónimo coincide con el ejemplo. [DLE](https://dle.rae.es/apechar) |
| ES | `apiparse` | Quitadas las etiquetas gramatical y de registro; explicado como comer o beber demasiado. Se priorizó un sinónimo más claro. [DLE](https://dle.rae.es/apiparse) |
| ES | `aquellar` | Explicado directamente el uso para reemplazar un verbo que no se sabe o no se quiere decir. [DLE](https://dle.rae.es/aquellar) |
| ES | `arrancapinos` | Explicada primero la idea y conservado el uso informal con palabras sencillas. [DLE](https://dle.rae.es/arrancapinos) |
| ES | `berzas` | Sustituida la etiqueta técnica «coloquial y despectivo» por «insulto informal» y una explicación directa. [DLE](https://dle.rae.es/berzas) |

## Lote 280

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cantonero` | Reunidos sus sentidos con palabras directas; el primer sinónimo y el ejemplo ahora coinciden. [DLE](https://dle.rae.es/cantonero), [cantonear](https://dle.rae.es/cantonear) |
| ES | `carcaman` | Actualizados los sentidos y el uso regional; aclarado el significado de cada uno. [DLE](https://dle.rae.es/carcam%C3%A1n) |
| ES | `corriveras` | Explicado directamente como variante de «correverás»; quitadas las etiquetas innecesarias. [DLE](https://dle.rae.es/correver%C3%A1s) |
| ES | `diantre` | Simplificada la explicación del nombre y añadidos sus usos para expresar sorpresa, admiración o disgusto. [DLE](https://dle.rae.es/diantre) |
| ES | `diantre-2` | Cambiada la etiqueta gramatical por una explicación directa de cuándo se dice. [DLE](https://dle.rae.es/diantre) |
| ES | `empanado-distracted` | Explicado directamente como distraído o confuso; conservado el uso informal en España. [DLE](https://dle.rae.es/empanado) |

## Lote 281

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acumen` | Explicado como capacidad para entender y juzgar; simplificado el primer sinónimo y alineado el ejemplo. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/acumen) |
| ES | `acumulo` | Sustituida la explicación circular por «reunir o amontonar cosas». [DLE](https://dle.rae.es/ac%C3%BAmulo) |
| ES | `adanismo` | Quitada la etiqueta gramatical; separados el hábito y los sentidos históricos con palabras más directas. [DLE](https://dle.rae.es/adanismo) |
| ES | `adarce` | Simplificada la descripción de la costra de sal que deja el agua del mar. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/adarce) |
| ES | `adarme` | Explicada la antigua unidad de peso en gramos; se priorizó «pizca» para el ejemplo. [DLE](https://dle.rae.es/adarme) |

## Lote 282

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acuatil` | Sustituida la etiqueta gramatical y la explicación circular por una frase directa. |
| ES | `acubado` | Quitada la etiqueta gramatical y ordenados los sinónimos según el ejemplo. [DLE](https://dle.rae.es/acubado) |
| ES | `acubilar` | Explicado como llevar al cerdo a la pocilga; conservado el uso en Asturias. [DLE](https://dle.rae.es/acubilar) |
| ES | `acucharado` | Quitada la etiqueta gramatical y explicado el parecido con la parte honda de una cuchara. [DLE](https://dle.rae.es/acucharado) |
| ES | `acuchilladizo` | Sustituido «esgrimidor» por «luchador con espada» y conservado que es una palabra antigua. [DLE](https://dle.rae.es/acuchilladizo) |

## Lote 283

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acucia` | Explicados con palabras comunes sus sentidos de prisa, cuidado y deseo intenso. [DLE](https://dle.rae.es/acucia) |
| ES | `acuciosidad` | Sustituida la fórmula circular por una explicación directa de cuidado y rapidez. [DLE](https://dle.rae.es/acuciosidad) |
| ES | `acucioso` | Simplificados sus dos sentidos; se cambió «diligente» por «cuidadoso» en el primer sinónimo. [DLE](https://dle.rae.es/acucioso) |
| ES | `acuicultura` | Explicado como cría de animales y plantas acuáticos y como las técnicas para hacerlo. [DLE](https://dle.rae.es/acuicultura) |
| ES | `acumulable` | Explicado en el contexto del ejemplo: algo que puede sumarse a otras ayudas. [DLE](https://dle.rae.es/acumulable) |

## Lote 284

| Idioma | ID | Decisión |
|---|---|---|
| ES | `acuidad` | Explicados con palabras directas sus sentidos de filo, percepción e intensidad. [DLE](https://dle.rae.es/acuidad) |
| ES | `acultural` | Quitada la etiqueta gramatical; explicado como algo ajeno a una cultura o sin rasgos culturales. [DLE](https://dle.rae.es/acultural) |
| ES | `acuminado` | Cambiado «gradualmente» por «poco a poco» y simplificados ejemplo y sinónimo. [DLE](https://dle.rae.es/acuminado) |
| ES | `acuminoso` | Sustituida la etiqueta «desusado» por «palabra antigua»; el ejemplo ahora coincide con el primer sinónimo. [DLE](https://dle.rae.es/acuminoso) |
| ES | `acuosidad` | Quitadas la etiqueta gramatical, la explicación circular y el sinónimo en inglés. [DLE](https://dle.rae.es/acuosidad) |

## Lote 285

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abisal` | Explicados con palabras sencillas el sentido general y el uso para las zonas marinas profundas. [DLE](https://dle.rae.es/abisal) |
| ES | `acurado` | Quitada la etiqueta gramatical y explicado con palabras comunes; se conserva que es una palabra antigua. [DLE](https://dle.rae.es/acurado) |
| ES | `acusable` | Conservada la definición breve; sustituido el sinónimo técnico por una frase directa. [DLE](https://dle.rae.es/acusable) |
| ES | `acuto` | Sustituida la etiqueta «desusado» y simplificados los sentidos de punta y sonido. [DLE](https://dle.rae.es/acuto) |
| ES | `adahala` | Explicada como un extra añadido al precio o al sueldo; se indica que es una palabra antigua. [DLE](https://dle.rae.es/adahala), [adehala](https://dle.rae.es/adehala) |

## Lote 286

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adamadura` | Sustituida la etiqueta gramatical; explicadas sus ideas de feminidad y manera de comportarse. [DLE](https://dle.rae.es/adamadura), [Tesoro histórico](https://temporalweb.asale.org/tdhle/adamadura) |
| ES | `adamante` | Cambiada la etiqueta «desusado» por «palabra antigua». [DLE](https://dle.rae.es/adamante) |
| ES | `adanico` | Quitada la etiqueta gramatical y explicada la relación con Adán en palabras directas. [DLE](https://dle.rae.es/ad%C3%A1nico) |
| ES | `adanida` | Explicada como persona considerada descendiente de Adán; se mantiene su uso religioso. [DLE](https://dle.rae.es/adanida), [Tesoro histórico](https://temporalweb.asale.org/tdhle/adanida) |
| ES | `adaraga` | Explicada como variante antigua de «adarga»; simplificada la descripción del escudo. [Tesoro histórico de la RAE](https://temporalraeweb.rae.es/dhle/adarga), [DLE](https://dle.rae.es/adarga) |

## Lote 287

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adargama` | Explicada como harina muy fina; cambiado «desusado» por «palabra antigua». [DLE](https://dle.rae.es/ad%C3%A1rgama) |
| ES | `adefesio` | Simplificados sus sentidos de persona o cosa ridícula y de algo absurdo. [DLE](https://dle.rae.es/adefesio) |
| ES | `adefina` | Resumidos los sentidos de guiso y recipiente; explicado el uso antiguo. [DLE](https://dle.rae.es/adefina) |
| ES | `adehala` | Explicados los extras que se añaden al precio o al sueldo. [DLE](https://dle.rae.es/adehala) |
| ES | `adelantador` | Quitadas las etiquetas gramaticales y expresado de forma directa que algo avanza o hace avanzar. [DLE](https://dle.rae.es/adelantador) |

## Lote 288

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adelfico` | Simplificada la explicación de los estambres unidos; se conserva el sentido botánico histórico. [DLE](https://dle.rae.es/ad%C3%A9lfico), [Tesoro histórico](https://temporalweb.asale.org/tdhle/adelfia) |
| ES | `adelfo` | Explicados con palabras comunes los estambres unidos por sus hilos; se conserva el sentido histórico. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/adelfo) |
| ES | `adelgazador` | Separados sus sentidos de ayuda para adelgazar y producto que diluye pintura. [DLE](https://dle.rae.es/adelgazador), [diluyente](https://temporalweb.asale.org/diccionario-estudiante/diluyente) |
| ES | `adelinar` | Quitada la etiqueta técnica; explicados los sentidos de aliñar, arreglar y corregir. [DLE](https://dle.rae.es/adeli%C3%B1ar) |
| ES | `adelino` | Sustituida la explicación circular por «arreglo o aliño»; se indica que es una palabra antigua. [DLE, 23.ª edición](https://dle.rae.es/docs/DLE-Edici%C3%B3n-del-Tricentenario.pdf) |

## Lote 289

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ademan` | Quitada la etiqueta gramatical y explicado el gesto con una frase directa. [DLE](https://dle.rae.es/adem%C3%A1n) |
| ES | `ademar` | Explicado como poner soportes en una mina; el ejemplo usa un sinónimo claro. [DLE](https://dle.rae.es/ademar) |
| ES | `adempribio` | Resumido como pasto comunal compartido por pueblos de Aragón. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/adempribio) |
| ES | `ademprio` | Simplificada la definición del terreno comunal de pastos en Aragón. [DLE](https://dle.rae.es/ademprio) |
| ES | `adenda` | Quitadas las etiquetas gramaticales y la repetición; ajustado el ejemplo al primer sinónimo. [DLE](https://dle.rae.es/adenda) |

## Lote 290

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adenoideo` | Explicado con palabras directas como relativo al tejido situado detrás de la nariz. [DLE](https://dle.rae.es/adenoideo) |
| ES | `adenopatico` | Simplificada la referencia médica a ganglios hinchados o con cambios. [DLE](https://dle.rae.es/adenop%C3%A1tico) |
| ES | `adenoso` | Quitada la etiqueta gramatical y explicado su sentido con glándulas; se indica que es palabra antigua. [DLE](https://dle.rae.es/adenoso) |
| ES | `adensar` | Revisadas y conservadas sus dos definiciones breves; el ejemplo muestra cómo se espesa el aceite. [DLE](https://dle.rae.es/adensar) |
| ES | `adentellar` | Conservada la definición sencilla de «morder» y cambiado el ejemplo por una situación cotidiana. [DLE](https://dle.rae.es/adentellar) |

## Lote 291

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aderra` | Explicada como cuerda para prensar aceitunas y señalada como palabra antigua. [Nota académica de la RAE](https://revistas.rae.es/bilrae/article/view/285/711) |
| ES | `adestrar` | Cambiada la etiqueta gramatical por una explicación directa; se indica que se usa poco. [DLE](https://dle.rae.es/adestrar), [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/adestrar) |
| ES | `adestria` | Simplificada como habilidad y señalada como palabra poco usada. |
| ES | `adherecer` | Explicado como pegarse; se indica que es una palabra antigua. [DLE](https://dle.rae.es/adherecer) |
| ES | `adherente` | Resumidos sus sentidos de algo que pega y de persona que apoya una idea. [DLE](https://dle.rae.es/adherente) |

## Lote 292

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adherir` | Separados con frases breves los sentidos de pegarse a algo y apoyar una idea. [DLE](https://dle.rae.es/adherir) |
| ES | `adhesividad` | Quitada la etiqueta gramatical y explicada como capacidad para pegarse. [DLE](https://dle.rae.es/adhesividad) |
| ES | `adhortar` | Simplificada como pedir o animar; se indica que es una palabra antigua. [DLE](https://dle.rae.es/adhortar) |
| ES | `adiafa` | Explicada como regalo o comida que recibían los marineros en el puerto. [DLE](https://dle.rae.es/adiafa) |
| ES | `adiano` | Explicado como algo muy bueno o valioso; se indica que es palabra antigua. [DLE](https://dle.rae.es/adiano) |

## Lote 293

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adiar` | Explicado como elegir fecha; se conserva que es una palabra poco usada. [DLE](https://dle.rae.es/adiar) |
| ES | `adicionador` | Quitada la etiqueta gramatical y aclarado el uso como sustancia que se añade. [DLE](https://dle.rae.es/adicionador) |
| ES | `adicionar` | Quitada la etiqueta gramatical y resumido como añadir algo a un grupo o escrito. [DLE](https://dle.rae.es/adicionar) |
| ES | `adinamia` | Sustituida la etiqueta médica por una explicación directa de la debilidad muscular. [DLE](https://dle.rae.es/adinamia) |
| ES | `adinerarse` | Explicado con palabras comunes como hacerse rico o tener más dinero. [DLE](https://dle.rae.es/adinerado) |

## Lote 294

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adiposidad` | Quitada la etiqueta gramatical y sustituido «tejido adiposo» por «grasa». [DLE](https://dle.rae.es/adiposidad) |
| ES | `adiposis` | Simplificada la definición de acumulación excesiva de grasa; ajustado el ejemplo al primer sinónimo. [DLE](https://dle.rae.es/adiposis) |
| ES | `aditamento` | Quitada la etiqueta gramatical y resumido como cosa añadida a otra. [DLE](https://dle.rae.es/aditamento) |
| ES | `aditicio` | Definición directa según la acepción «que añade»; ajustado el ejemplo. [DLE](https://dle.rae.es/aditicio) |
| ES | `adivinaja` | Simplificada como adivinanza; corregida la marca de uso a «palabra coloquial». [DLE](https://dle.rae.es/adivinaja) |

## Lote 295

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adjetivar` | Reducida la explicación a los usos de aplicar adjetivos y convertir una palabra en adjetivo. [DLE](https://dle.rae.es/adjetivar) |
| ES | `adjuntar` | Definido directamente como enviar algo junto con un escrito o mensaje. [DLE](https://dle.rae.es/adjuntar) |
| ES | `adjuntia` | Simplificada como puesto de profesor o profesora adjunta. [DLE](https://dle.rae.es/adjunt%C3%ADa) |
| ES | `adjurable` | Sustituida la explicación técnica y conservado su uso antiguo con palabras sencillas. [DLE](https://dle.rae.es/adjurable) |
| ES | `adjurador` | Explicado como quien hace un conjuro para expulsar un espíritu; se conserva que es una palabra antigua. [DLE](https://dle.rae.es/adjurador) |

## Lote 296

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adjurar` | Corregido el significado según el DLE y explicado como pedir algo con insistencia; se conserva que es una palabra antigua. [DLE](https://dle.rae.es/adjurar) |
| ES | `adjutor` | Quitada la marca de desuso que no aparece en el DLE actual y simplificada la definición. [DLE](https://dle.rae.es/adjutor) |
| ES | `adlatere` | Simplificada la definición y conservado el sentido despectivo. [DLE](https://dle.rae.es/adl%C3%A1tere) |
| ES | `adminicular` | Simplificada la definición y mantenido su uso sobre todo jurídico. [DLE](https://dle.rae.es/adminicular) |
| ES | `adminiculo` | Resumidos sus dos sentidos: ayuda y objeto que se lleva por si hace falta. [DLE](https://dle.rae.es/admin%C3%ADculo) |

## Lote 297

| Idioma | ID | Decisión |
|---|---|---|
| ES | `admirativo` | Quitada la explicación gramatical, simplificados los sinónimos y definida directamente. [DLE](https://dle.rae.es/admirativo) |
| ES | `admixtion` | Reducida la definición a «mezcla», simplificados los sinónimos y conservado que es una palabra antigua. [DLE](https://dle.rae.es/admixti%C3%B3n) |
| ES | `admonitor` | Simplificada la definición y los sinónimos; conservado el uso religioso. [DLE](https://dle.rae.es/admonitor) |
| ES | `adobador` | Explicados con palabras sencillas sus usos y sinónimos para alimentos, pieles y otros objetos. [DLE](https://dle.rae.es/adobador) |
| ES | `adobar` | Resumidos sus usos y sinónimos para sazonar alimentos, preparar pieles y arreglar algo. [DLE](https://dle.rae.es/adobar) |

## Lote 298

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adocenado` | Simplificadas sus dos acepciones; actualizado el primer sinónimo y su ejemplo. [DLE](https://dle.rae.es/adocenado) |
| ES | `adocenar` | Definido directamente como agrupar cosas de doce en doce; ajustado el ejemplo. [DLE](https://dle.rae.es/adocenar) |
| ES | `adocilar` | Simplificada la definición y conservado el uso rural de Valladolid según fuentes históricas de la RAE. [Tesoro histórico de la RAE](https://temporalweb.asale.org/tdhle/adocilar) |
| ES | `adoctrinador` | Sustituida la explicación abstracta por una descripción directa y ejemplos claros. [DLE](https://dle.rae.es/adoctrinador) |
| ES | `adoctrinar` | Explicado con palabras comunes y actualizado el ejemplo para que muestre el significado. [DLE](https://dle.rae.es/adoctrinar) |

## Lote 299

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adolecer` | Resumidos sus usos actuales y antiguo; simplificado el ejemplo con la falta de financiación. [DLE](https://dle.rae.es/adolecer) |
| ES | `adoleciente` | Explicado con palabras sencillas a partir de los sentidos de enfermedad, defecto y carencia. [DLE](https://dle.rae.es/adoleciente) |
| ES | `adolorado` | Sustituida la explicación por «que siente dolor» y alineado el ejemplo con «dolorido». [DLE](https://dle.rae.es/adolorado) |
| ES | `adolorar` | Simplificado como entristecer o causar pesar; conservado que se usa poco. [DLE](https://dle.rae.es/adolorar) |
| ES | `adonado` | Explicado con palabras comunes y conservado que es una palabra antigua. [DLE](https://dle.rae.es/adonado) |

## Lote 300

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adonarse` | Simplificada la definición y conservado que es una palabra antigua. [DLE](https://dle.rae.es/adonarse) |
| ES | `adonecer` | Explicado como aumentar o crecer; conservado su uso regional. [DLE](https://dle.rae.es/adonecer) |
| ES | `adonico` | Explicado como algo relativo al adonio, con una descripción breve del verso. [DLE](https://dle.rae.es/ad%C3%B3nico) |
| ES | `adonio` | Simplificado como verso de cinco sílabas; añadido un sinónimo descriptivo. [DLE](https://dle.rae.es/adonio) |
| ES | `adonizarse` | Simplificada la definición y cambiado el primer sinónimo para alinearlo con el ejemplo. [DLE](https://dle.rae.es/adonizarse) |

## Lote 301

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adopcionismo` | Simplificada la explicación de la doctrina y actualizado el ejemplo. [DLE](https://dle.rae.es/adopcionismo) |
| ES | `adoptante` | Definido directamente y actualizado el ejemplo para mostrar a una persona adoptante. [DLE](https://dle.rae.es/adoptante) |
| ES | `adoquinado` | Explicados sus usos como adjetivo y sustantivo con palabras comunes; renovado el ejemplo. [DLE](https://dle.rae.es/adoquinado) |
| ES | `adoquinar` | Simplificada la definición como poner adoquines para pavimentar. [DLE](https://dle.rae.es/adoquinar) |
| ES | `ador` | Definido como el tiempo asignado para regar por turnos. [DLE](https://dle.rae.es/ador) |
## Lote 302

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adorador` | Simplificada la definición para incluir el sentido de culto y el de admiración. [DLE](https://dle.rae.es/adorador) |
| ES | `adorante` | Definido directamente como quien adora o rinde culto. [DLE](https://dle.rae.es/adorante) |
| ES | `adoratriz` | Explicado con palabras comunes y conservado el uso femenino. [DLE](https://dle.rae.es/adoratriz) |
| ES | `adormecedor` | Simplificadas sus ideas de causar sueño y reducir la sensibilidad. [DLE](https://dle.rae.es/adormecedor) |
| ES | `adormecer` | Simplificadas sus ideas de causar sueño, reducir sensibilidad y perder atención. [DLE](https://dle.rae.es/adormecer) |
## Lote 303

| Idioma | ID | Decisión |
|---|---|---|
| ES | `reoca` | Se explica directamente cuándo algo o alguien es «la reoca» y se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/reoca) |
| ES | `repanocha` | Se elimina la fórmula «expresión para decir» y se aclara el sentido positivo o negativo. [DLE](https://dle.rae.es/repanocha) |
| ES | `sanseacabo` | Se describe directamente su uso para dar un asunto por terminado. [DLE](https://dle.rae.es/sanseacab%C3%B3) |
| ES | `provincialismo` | Se sustituye la explicación metalingüística por una definición directa y se conserva el ejemplo regional. [DLE](https://dle.rae.es/provincialismo) |
| ES | `tragala` | Se aclaran con palabras comunes los sentidos de canción política histórica e imposición. [DLE](https://dle.rae.es/tr%C3%A1gala) |
## Lote 304

| Idioma | ID | Decisión |
|---|---|---|
| ES | `armoniaco` | Se elimina «otra forma de decir» y se conserva que es un nombre antiguo del amoniaco. [DLE](https://dle.rae.es/armoniaco) |
| ES | `bufonada` | Se sustituye la explicación metalingüística por «broma o burla» y se rehace el ejemplo. [DLE](https://dle.rae.es/bufonada) |
| ES | `concuno` | Se explica la relación con «concuñado» y se mantiene su uso regional. [DLE](https://dle.rae.es/concu%C3%B1o) |
| ES | `te-veo-mensaje` | Se define el propósito del mensaje con palabras directas y se conserva el ejemplo del chat. |
| ES | `erasmiano` | Se explica la pronunciación del griego antiguo con frases cortas y se actualiza el ejemplo. [DLE](https://dle.rae.es/erasmiano) |
## Lote 305

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chinchoso` | Se elimina «en uso coloquial» y se define directamente como «Que molesta y resulta pesado»; el ejemplo usa el sinónimo en la misma situación. [DLE](https://dle.rae.es/chinchoso) |

## Lote 306

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cacarear` | Se definen directamente sus dos sentidos y se conserva un ejemplo breve con el sinónimo exacto del canto del gallo. [DLE](https://dle.rae.es/cacarear) |

## Lote 307

| Idioma | ID | Decisión |
|---|---|---|
| ES | `timo` | Se conserva como entrada de anatomía: el DLE distingue la glándula de otras palabras homónimas. Se acorta la explicación y se sustituye el ejemplo metalingüístico por uno de cocina. [DLE](https://dle.rae.es/timo) |
| ES | `tojarra` | Se elimina la exclusión por fauna o flora: el DLE la define como un tronco hueco donde anidan abejas. Se explica directamente y se crea un ejemplo. [DLE](https://dle.rae.es/tojarra), [tojo](https://dle.rae.es/tojo) |

## Lote 308

| Idioma | ID | Decisión |
|---|---|---|
| ES | `morro-7` | Se cambia «en sentido coloquial» por una nota sencilla de uso informal. Se sustituye «labios gruesos» por «labios» para que el sinónimo y el ejemplo sean naturales. [DLE](https://dle.rae.es/morro) |
| ES | `morro-8` | Se define directamente el descaro y se expresa el registro con «Es un uso informal». [DLE](https://dle.rae.es/morro) |
| ES | `moscardon-2` | Se elimina la etiqueta metalingüística y se explica directamente por qué molesta la persona. Se conserva la nota de uso informal. [DLE](https://dle.rae.es/moscard%C3%B3n) |
| ES | `moscon-2` | Se define directamente a la persona que molesta e insiste; el registro se expresa con palabras sencillas. [DLE](https://dle.rae.es/mosc%C3%B3n) |

## Lote 309

| Idioma | ID | Decisión |
|---|---|---|
| ES | `berzotas` | Se explica directamente como insulto informal y se alinea el primer sinónimo con la frase del ejemplo. [DLE](https://dle.rae.es/berzotas) |
| ES | `cambalachear` | Se cambia la etiqueta gramatical y la definición circular por «Hacer trueques de algo». Se reescribe el ejemplo con el primer sinónimo. [DLE](https://dle.rae.es/cambalachear) |
| ES | `cambalachero` | Se reemplaza la descripción gramatical por «Persona que hace trueques» y se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/cambalachero) |

## Lote 310

| Idioma | ID | Decisión |
|---|---|---|
| ES | `candajon` | Se explica directamente que la persona va de casa en casa; se conserva el uso informal con una nota sencilla y se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/candaj%C3%B3n), [corretear](https://dle.rae.es/corretear) |
| ES | `cansio` | Se elimina la etiqueta gramatical y se explica el significado con una referencia directa a Salamanca. [DLE](https://dle.rae.es/cans%C3%ADo) |
| ES | `cantoneo` | Se cambia «contoneo» y la explicación gramatical por una descripción directa; se conserva el registro informal con palabras sencillas. [DLE](https://dle.rae.es/cantoneo) |
| ES | `carpinterear` | Se cambia la etiqueta gramatical por una explicación directa y se conserva el uso regional; se ajustan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/carpinterear) |

## Lote 311

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cachondear` | Se sustituye la etiqueta gramatical por una explicación directa y se conservan tanto el sentido informal como el uso de México; se alinea el ejemplo con el primer sinónimo. [DLE](https://dle.rae.es/cachondear) |
| ES | `cerracatin` | Se retira la etiqueta gramatical y se explica «tacaño» con palabras cotidianas. [DLE](https://dle.rae.es/cerracat%C3%ADn) |
| ES | `chacharon` | Se cambia la etiqueta gramatical por «persona que habla mucho» y una nota sencilla de uso informal. [DLE](https://dle.rae.es/chachar%C3%B3n), [chacharero](https://dle.rae.es/chacharero) |
| ES | `comadrear` | Se sustituye la etiqueta gramatical por una explicación directa y se conservan sus sentidos regionales; se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/comadrear) |

## Lote 312

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comadreo` | Se define directamente como una conversación informal y se cambian el ejemplo y el primer sinónimo. [DLE](https://dle.rae.es/comadreo) |
| ES | `comiqueria` | Se explica como un grupo de cómicos con palabras sencillas; se reemplaza el ejemplo histórico por una situación actual. [DLE](https://dle.rae.es/comiquer%C3%ADa) |
| ES | `conteston` | Se sustituye la explicación gramatical por una descripción directa y se simplifica el ejemplo. [DLE](https://dle.rae.es/contest%C3%B3n) |
| ES | `copion` | Se elimina la etiqueta gramatical y se aclara el sentido y el tono de la palabra. [DLE](https://dle.rae.es/copi%C3%B3n) |

## Lote 313

| Idioma | ID | Decisión |
|---|---|---|
| ES | `corajina` | Se explica directamente como un enojo repentino e intenso; se alinea el ejemplo con un sinónimo más claro. [DLE](https://dle.rae.es/corajina) |
| ES | `corcusido` | Se conserva la idea de una costura mal hecha y se quita la etiqueta gramatical. [DLE](https://dle.rae.es/corcusido) |
| ES | `corcusir` | Se explica directamente cómo se cose la ropa; se simplifica el sinónimo y se ajusta el ejemplo. [DLE](https://dle.rae.es/corcusir) |
| ES | `corpachon` | Se cambia la explicación gramatical por «cuerpo muy grande» y se conserva la nota de uso informal. [DLE](https://dle.rae.es/corpach%C3%B3n) |
## Lote 314

| Idioma | ID | Decisión |
|---|---|---|
| ES | `correveidile` | Se explica directamente qué hace, se conserva el otro sentido y se indica que es una palabra informal. [DLE](https://dle.rae.es/correveidile), [alcahuete](https://dle.rae.es/alcahuete) |
| ES | `cosicosa` | Se define como acertijo, se marca su uso informal con palabras sencillas y se pone «acertijo» primero entre los sinónimos. [DLE](https://dle.rae.es/cosicosa) |
| ES | `critiqueo` | Se elimina la etiqueta gramatical y se explica como una conversación con comentarios negativos. [DLE](https://dle.rae.es/critiqueo), [criticar](https://dle.rae.es/criticar) |
| ES | `curda` | Se explican con frases sencillas los sentidos de persona borracha y borrachera, y se indica que es informal. [DLE](https://dle.rae.es/curda) |

## Lote 315

| Idioma | ID | Decisión |
|---|---|---|
| ES | `curre` | Se explica directamente como trabajo o acción de trabajar y se expresa su uso informal con palabras sencillas. [DLE](https://dle.rae.es/curre) |
| ES | `currelar` | Se explica directamente como trabajar y se conserva en lenguaje sencillo que es una palabra informal de España. [DLE](https://dle.rae.es/currelar), [currar](https://dle.rae.es/currar) |
| ES | `cusir` | Se explica que es coser mal, se mejora el ejemplo y se alinea con «mal cosido». [DLE](https://dle.rae.es/cusir), [corcusir](https://dle.rae.es/corcusir) |
| ES | `cuzo` | Se explica la conducta con una frase directa y se conserva la zona donde se usa. [DLE](https://dle.rae.es/cuzo) |
## Lote 316

| Idioma | ID | Decisión |
|---|---|---|
| ES | `derrenegar` | Se explica como «odiar mucho» y se cambia el ejemplo para que suene natural con el sinónimo. [DLE](https://dle.rae.es/derrenegar) |
| ES | `desbeber` | Se cambia la explicación médica por «hacer pis» y se alinea el ejemplo. [DLE](https://dle.rae.es/desbeber) |
| ES | `descomer` | Se cambia la explicación técnica por «hacer caca» y se crea un ejemplo cotidiano. [DLE](https://dle.rae.es/descomer) |
| ES | `dicharachero-2` | Se explica directamente qué suele decir la persona y se expresa su uso informal con palabras sencillas. [DLE](https://dle.rae.es/dicharachero) |
## Lote 317

| Idioma | ID | Decisión |
|---|---|---|
| ES | `dicharacho` | Se define como una frase grosera y se conserva la nota de uso informal con palabras sencillas. [DLE](https://dle.rae.es/dicharacho) |
| ES | `dificultoso-3` | Se explica directamente el uso referido a una cara o figura de aspecto raro. [DLE](https://dle.rae.es/dificultoso) |
| ES | `dolorosa-bill` | Se define como una cuenta y se explica que se dice en broma. [DLE](https://dle.rae.es/doloroso) |
| ES | `empapelar-expediente` | Se explica como iniciar un caso oficial y se alinea el ejemplo con ese sinónimo sencillo. [DLE](https://dle.rae.es/empapelar) |
## Lote 318

| Idioma | ID | Decisión |
|---|---|---|
| ES | `empapelar-proceso` | Se explica como empezar un juicio y se sustituye el sinónimo jurídico por una frase más clara. [DLE](https://dle.rae.es/empapelar) |
| ES | `empaquetar-multar` | Se cambia la fórmula metalingüística por una explicación directa de la multa o el castigo. [DLE](https://dle.rae.es/empaquetar) |
| ES | `emparrado-hairstyle` | Se explica el peinado con palabras sencillas y se conserva que el término es informal. [DLE](https://dle.rae.es/emparrado) |
| ES | `empelotarse-tangle` | Se cambia «riña» por «pelea» y se explica directamente la expresión. [DLE](https://dle.rae.es/empelotarse) |
## Lote 319

| Idioma | ID | Decisión |
|---|---|---|
| ES | `empelotarse-undress` | Se define como desnudarse o quedarse sin ropa y se conserva dónde se usa. [DLE](https://dle.rae.es/empelotarse) |
| ES | `empinar-beber` | Se explica directamente como beber mucho, especialmente vino, y se indica que es informal. [DLE](https://dle.rae.es/empinar) |
| ES | `empingorotar-adornar` | Se explica como adornar demasiado y se conserva el tono de desprecio con palabras sencillas. [DLE](https://dle.rae.es/empingorotar) |
| ES | `empollar-estudiar` | Se define como estudiar mucho una materia o lección y se indica que es informal. [DLE](https://dle.rae.es/empollar) |
## Lote 320

| Idioma | ID | Decisión |
|---|---|---|
| ES | `enjaretar` | Se explica como hacer o decir algo deprisa y sin orden; se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/enjaretar) |
| ES | `enzalamar` | Se cambia la etiqueta gramatical por una explicación directa y un sinónimo sencillo. [DLE](https://dle.rae.es/enzalamar) |
| ES | `escamonearse` | Se define directamente como empezar a desconfiar y se expresa el uso informal con claridad. [DLE](https://dle.rae.es/escamonearse) |
| ES | `estirajar` | Se define como estirar hasta deformar y se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/estirajar) |
## Lote 321

| Idioma | ID | Decisión |
|---|---|---|
| ES | `estirajon` | Se explica como un tirón brusco; se conserva la marca de uso informal con palabras sencillas. [DLE](https://dle.rae.es/estiraj%C3%B3n), [estirón](https://dle.rae.es/estir%C3%B3n) |
| ES | `estirazar` | Se define directamente como estirar algo y se alinea el ejemplo con el primer sinónimo. [DLE](https://dle.rae.es/estirazar) |
| ES | `fachoso` | Se explica el sentido mostrado por el ejemplo como tener mal aspecto o parecer ridículo; se conserva la marca de uso informal en lenguaje sencillo. [DLE](https://dle.rae.es/fachoso) |
| ES | `falton` | Se define directamente como no cumplir las obligaciones, promesas o citas; se usa «incumplidor» como primer sinónimo y en el ejemplo. [DLE](https://dle.rae.es/falt%C3%B3n) |

## Lote 322

| Idioma | ID | Decisión |
|---|---|---|
| ES | `fantasmada` | Se define como una afirmación o acción exagerada para presumir; se reemplaza la etiqueta «coloquial» por una nota sencilla de uso. [DLE](https://dle.rae.es/fantasmada) |
| ES | `farandulear` | Se explica directamente como presumir o intentar llamar la atención; se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/farandulear) |
| ES | `fardar` | Se define directamente como presumir y se conserva en lenguaje sencillo la marca regional y de uso. [DLE](https://dle.rae.es/fardar) |
| ES | `feten` | Se mantiene la definición sencilla y se cambia «habla coloquial» por «conversaciones informales». [DLE](https://dle.rae.es/fet%C3%A9n) |

## Lote 323

| Idioma | ID | Decisión |
|---|---|---|
| ES | `fijon` | Se explica directamente como alguien que se fija en los detalles y se conserva que el uso es informal en Cuba y México. [DLE](https://dle.rae.es/fij%C3%B3n) |
| ES | `gansear` | Se reemplaza «gansadas» por «tonterías» y se expresa el registro con palabras sencillas. [DLE](https://dle.rae.es/gansear) |
| ES | `jeremias` | Se define como una persona que se lamenta continuamente; se retira la explicación sobre el origen bíblico y se alinea el ejemplo con «llorica». [DLE](https://dle.rae.es/jerem%C3%ADas) |
| ES | `jumera` | Se define directamente como borrachera y se cambia la etiqueta «coloquial» por una nota sencilla de uso. [DLE](https://dle.rae.es/jumera) |

## Lote 324

| Idioma | ID | Decisión |
|---|---|---|
| ES | `lacha` | Se define directamente como vergüenza y se sustituye la etiqueta «coloquial» por una nota sencilla. [DLE](https://dle.rae.es/lacha) |
| ES | `lagarton` | Se explica «taimado» con palabras más comunes y se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/lagart%C3%B3n) |
| ES | `lelo` | Se cambia «aturdido» y «espabilado» por palabras más conocidas; se conserva la marca de uso. [DLE](https://dle.rae.es/lelo) |
| ES | `lesear` | Se conserva el sentido y la marca regional de Chile, con una explicación directa y sencilla. [DLE](https://dle.rae.es/lesear) |

## Lote 325

| Idioma | ID | Decisión |
|---|---|---|
| ES | `maja` | Se define directamente como agradable o atractiva y se expresa el registro con palabras sencillas. [DLE](https://dle.rae.es/majo) |
| ES | `majo` | Se define directamente y se conserva que es un uso informal de España; se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/majo) |
| ES | `malasombra` | Se define directamente como alguien que tiene malas intenciones y se reemplaza la etiqueta de registro por una nota sencilla. [DLE](https://dle.rae.es/malasombra) |
| ES | `mascujar` | Se explica «mascullar» con palabras más claras y se conserva que es informal. [DLE](https://dle.rae.es/mascujar) |

## Lote 326

| Idioma | ID | Decisión |
|---|---|---|
| ES | `manduca` | Se define directamente como comida y se cambia «habla informal» por una expresión más sencilla. [DLE](https://dle.rae.es/manduca) |
| ES | `mecachis` | Se explica como una palabra suave para expresar sorpresa o molestia y se aclara su uso informal. [DLE](https://dle.rae.es/mecachis) |
| ES | `melona` | Se reemplaza «necia» por «poco lista» y se expresa con claridad que es un insulto informal. [DLE](https://dle.rae.es/melona) |
| ES | `memo` | Se explica «poco juicio» con palabras más comunes y se conserva que es un insulto informal. [DLE](https://dle.rae.es/memo) |

## Lote 327

| Idioma | ID | Decisión |
|---|---|---|
| ES | `molon-3` | Se explica directamente como algo que gusta o resulta atractivo, con una nota sencilla de uso. [DLE](https://dle.rae.es/mol%C3%B3n) |
| ES | `momio-2` | Se cambia «cosa valiosa» por «algo valioso» y se conserva la idea de conseguirlo con poco dinero o esfuerzo. [DLE](https://dle.rae.es/momio) |
| ES | `morro-7` | Se revisa la ficha del lote 308 y se precisa que se refiere especialmente a labios grandes; se simplifica la nota de uso. [DLE](https://dle.rae.es/morro) |
| ES | `morro-8` | Se revisa la ficha del lote 308 y se aclara el significado con «descaro o atrevimiento». [DLE](https://dle.rae.es/morro) |

## Lote 328

| Idioma | ID | Decisión |
|---|---|---|
| ES | `palique` | Se define como una conversación sobre algo poco importante y se evita repetir «informal» en la explicación. [DLE](https://dle.rae.es/palique) |
| ES | `palmar-die` | Se define directamente como morir y se expresa el uso coloquial con palabras sencillas. [DLE](https://dle.rae.es/palmar) |
| ES | `palmar-lose` | Se explica directamente como perder en un juego o una apuesta, con una nota sencilla de uso. [DLE](https://dle.rae.es/palmar) |
| ES | `pampirolada-nonsense` | Se reemplazan «necedad» y «carece de importancia» por palabras más comunes; se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/pampirolada) |

## Lote 329

| Idioma | ID | Decisión |
|---|---|---|
| ES | `parida-2` | Se sustituye «sandez» por «tontería» y se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/parida) |
| ES | `parne` | Se explica directamente como dinero y se ordenan los sinónimos para que el primero coincida con el ejemplo. [DLE](https://dle.rae.es/parn%C3%A9) |
| ES | `pataleta` | Se conserva el sentido de disgusto o enfado y se simplifica la nota de uso. [DLE](https://dle.rae.es/pataleta) |
| ES | `patidifuso` | Se define como quedarse quieto por sorpresa y se sustituye «atónito» por «muy sorprendido» en el primer sinónimo y el ejemplo. [DLE](https://dle.rae.es/patidifuso) |

## Lote 330

| Idioma | ID | Decisión |
|---|---|---|
| ES | `patinar-5` | Se expresa directamente que puede significar perder eficacia o equivocarse, sin empezar con una etiqueta de uso. [DLE](https://dle.rae.es/patinar) |
| ES | `patinazo-2` | Se explica como un error importante y se sustituye «desacierto» por «error» en el primer sinónimo y el ejemplo. [DLE](https://dle.rae.es/patinazo) |
| ES | `patio-5` | Se define directamente como la situación o el estado de las cosas. [DLE](https://dle.rae.es/patio) |
| ES | `patitieso-2` | Se explica como quedarse muy sorprendido y se alinea el primer sinónimo sencillo con el ejemplo. [DLE](https://dle.rae.es/patitieso) |

## Lote 331

| Idioma | ID | Decisión |
|---|---|---|
| ES | `patada-2` | Se explica como una gestión o visita para conseguir algo y se conserva una nota sencilla de uso informal. [DLE](https://dle.rae.es/patada) |
| ES | `pataleta-2` | Se define la acepción de convulsión que parece fingida; se corrige el ejemplo para que la sustitución por «convulsión» conserve el sentido. [DLE](https://dle.rae.es/pataleta) |
| ES | `pateta` | Se explica directamente que significa «el diablo», con una nota sencilla de uso informal. [DLE](https://dle.rae.es/pateta) |
| ES | `pateta-2` | Se define como una persona con un problema en los pies o las piernas; se ajustan sinónimo y ejemplo a la acepción. [DLE](https://dle.rae.es/pateta) |

## Lote 332

| Idioma | ID | Decisión |
|---|---|---|
| ES | `paticojo` | Se define directamente como algo inestable o que cojea, y se cambia el ejemplo a un objeto inestable. [DLE](https://dle.rae.es/paticojo) |
| ES | `patitieso-3` | Se explica como caminar muy erguido para parecer importante; se alinea el primer sinónimo y el ejemplo. [DLE](https://dle.rae.es/patitieso) |
| ES | `patituerto-2` | Se expresa directamente que algo se desvía porque está torcido o mal hecho. [DLE](https://dle.rae.es/patituerto) |
| ES | `pechono` | Se conserva el uso boliviano y se explica como exagerar al practicar la religión; se actualiza la capa de rebase. [DLE](https://dle.rae.es/pecho%C3%B1o) |

## Lote 333

| Idioma | ID | Decisión |
|---|---|---|
| ES | `peladero-2` | Se sustituye la etiqueta metalingüística por una explicación directa y se simplifican sinónimo y ejemplo. [DLE](https://dle.rae.es/peladero) |
| ES | `pellejo-3` | Se define directamente como la piel de una persona, sin una nota de uso innecesaria. [DLE](https://dle.rae.es/pellejo) |
| ES | `peranton-3` | Se explica directamente que se refiere a una persona muy alta; se alinea el primer sinónimo. [DLE](https://dle.rae.es/perant%C3%B3n) |
| ES | `persignar-3` | Se expresan directamente los sentidos de sorpresa o escándalo y se conserva la nota de uso informal. [DLE](https://dle.rae.es/persignar) |

## Lote 334

| Idioma | ID | Decisión |
|---|---|---|
| ES | `persignar-4` | Se define directamente como empezar a vender y se alinea el ejemplo con el primer sinónimo. [DLE](https://dle.rae.es/persignar) |
| ES | `puntillon` | Se explica como un golpe con la punta del pie y se conserva la nota de uso informal. [DLE](https://dle.rae.es/puntill%C3%B3n) |
| ES | `perrillo-3` | Excluida: el sentido aparece solo en la locución completa «perrillo de todas bodas»; la ficha omite parte del lema. [DLE](https://dle.rae.es/perrillo) |
| ES | `pirla` | Excluida: el DLE recoge «pirla» como una peonza pequeña, no como un insulto a una persona. [DLE](https://dle.rae.es/pirla) |

## Lote 335

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agramado` | Se explica directamente la acción de machacar lino o cáñamo y el sentido de golpe o tunda; se alinea el primer sinónimo. [DLE](https://dle.rae.es/agramado) [DLE](https://dle.rae.es/agramar) |
| ES | `ajamonarse` | Se sustituye la explicación metalingüística por «engordar después de la juventud» y se conserva la marca de uso informal. [DLE](https://dle.rae.es/ajamonarse) |
| ES | `alfenicarse` | Excluida: el DLE marca los sentidos como poco usado o desusado, fuera del uso actual del diccionario. [DLE](https://dle.rae.es/alfe%C3%B1icarse) |
| ES | `andorga` | Se define directamente como «vientre o tripa» y se conserva una nota sencilla de uso informal. [DLE](https://dle.rae.es/andorga) |

## Lote 336

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adivinaja` | Se conserva la marca de uso informal con una nota sencilla: «Se usa en conversaciones informales». El DLE la define como «acertijo». [DLE](https://dle.rae.es/adivinaja) |
| ES | `calzonazos` | Se mantiene el sentido de hombre que se deja dominar o convencer por su pareja; se cambia «insulto coloquial» por «insulto informal». [DLE](https://dle.rae.es/calzonazos) |
| ES | `camandulero` | Se explican directamente la hipocresía y el engaño con palabras comunes; se ajusta el ejemplo para mostrar ese sentido. [DLE](https://dle.rae.es/camandulero) |
| ES | `cambalachar` | Se define directamente como intercambiar una cosa por otra y se quita el sentido de trato engañoso, que no respalda el DLE. [DLE](https://dle.rae.es/cambalachar) |

## Lote 337

| Idioma | ID | Decisión |
|---|---|---|
| ES | `caraba` | Se mantiene el sentido regional de «reunión festiva». Se aparta el significado de «ser la caraba», que el DLE registra como una locución. [DLE](https://dle.rae.es/caraba) |
| ES | `camelo` | Se explican con palabras comunes sus sentidos de noticia falsa, engaño, discurso sin sentido, burla y galanteo. [DLE](https://dle.rae.es/camelo) |
| ES | `caco` | Se conserva el sentido actual de «ladrón» y se retira de esta definición el sentido desusado de hombre tímido. [DLE](https://dle.rae.es/caco) |
| ES | `canonjia` | Se explica el cargo religioso y se conserva el sentido coloquial de empleo con poco trabajo y beneficio. [DLE](https://dle.rae.es/canonj%C3%ADa) |

## Lote 338

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chorbo` | Se define directamente como «novio o novia» y se quita la condición de relación estable, que el DLE no incluye en este sentido. [DLE](https://dle.rae.es/chorbo) |
| ES | `canguis` | Se define directamente como «miedo» y se conserva la nota de uso informal. [DLE](https://dle.rae.es/canguis) |
| ES | `chorrocientos` | Se explica la cantidad con palabras comunes y se conserva la nota de uso en El Salvador y México. [DLE](https://dle.rae.es/chorrocientos) |
| ES | `curdela` | Se cambia «coloquial» por una nota sencilla de uso informal y se define directamente como «persona borracha». [DLE](https://dle.rae.es/curdela) |

## Lote 339

| Idioma | ID | Decisión |
|---|---|---|
| EN | `pill` | Se explica directamente como una dosis sólida de medicamento que se traga; se conserva «informally» porque aclara el uso de «tablet» o «capsule». [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/pill) |
| EN | `ripoff` | Se sustituyen las etiquetas de uso por sus sentidos directos: trato o precio injusto, estafa o copia. Se ajustan los sinónimos y el ejemplo para mostrar el primer sentido. [Cambridge](https://dictionary.cambridge.org/dictionary/english/rip-off) |
| EN | `snoop` | Se explica directamente la búsqueda secreta de información y se conserva en una frase breve que suele referirse a asuntos privados y sonar desaprobatoria. [Cambridge](https://dictionary.cambridge.org/us/dictionary/learner-english/snoop) |
| EN | `keto` | Se quita la etiqueta «informal» y se explica directamente la dieta con pocos carbohidratos y más grasa; se ajusta el sinónimo del ejemplo. [Cambridge](https://dictionary.cambridge.org/dictionary/english/keto-diet) |

## Lote 340

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cachivache` | Se explican directamente sus sentidos de objeto y utensilio; el sentido antiguo de insulto se mantiene con palabras sencillas. [DLE](https://dle.rae.es/cachivache) |
| ES | `cambalache` | Se explican directamente el acuerdo poco claro y el intercambio de poco valor; se cambia el ejemplo al sentido de acuerdo y se ajusta el primer sinónimo. [DLE](https://dle.rae.es/cambalache) |
| ES | `camandula` | Se cambia «en uso coloquial» por una explicación directa de la hipocresía, la astucia y la persona poco fiable. El ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/cam%C3%A1ndula) |
| ES | `camelador` | Se sustituye la etiqueta «adjetivo o sustantivo coloquial» por una explicación directa; el ejemplo conserva los halagos y coincide con el primer sinónimo. [DLE](https://dle.rae.es/camelador) |

## Lote 341

| Idioma | ID | Decisión |
|---|---|---|
| ES | `bailongo` | Se explican directamente sus dos sentidos: una persona aficionada al baile y un baile popular y alegre. El ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/bailongo) |
| ES | `castanazo` | Se quita la etiqueta «coloquial» y se define directamente como golpe fuerte o puñetazo. El ejemplo usa «porrazo», que encaja con la caída. [DLE](https://dle.rae.es/casta%C3%B1azo) |
| ES | `cegato` | Se define directamente como alguien que ve poco. Se conserva en una frase sencilla que puede sonar ofensivo y se alinea el ejemplo con «corto de vista». [DLE](https://dle.rae.es/cegato) |
| ES | `chisgarabis` | Se cambia la etiqueta «coloquial» por una explicación directa de «poca seriedad» y «poca importancia». Se añade un sinónimo sencillo y se adapta el ejemplo. [DLE](https://dle.rae.es/chisgarab%C3%ADs) |

## Lote 342

| Idioma | ID | Decisión |
|---|---|---|
| ES | `casposo` | Se explican directamente sus sentidos literal y figurado; se conserva el uso negativo en España y se adapta el ejemplo al primer sinónimo. [DLE](https://dle.rae.es/casposo) |
| ES | `chorar` | Se define directamente como robar; se conserva en una frase sencilla que es una palabra informal y puede referirse a robar con habilidad. El ejemplo usa «robar». [DLE](https://dle.rae.es/chorar) |
| ES | `chorizar` | Se cambia la etiqueta «verbo coloquial o de germanía» por una definición directa y una nota sencilla de uso informal. Se conserva el ejemplo con «robar». [DLE](https://dle.rae.es/chorizar) |
| ES | `chupoptero` | Se explican directamente el aprovechamiento de otras personas y el sueldo cobrado sin trabajar. Se conserva que se usa como insulto y se ajusta el ejemplo. [DLE](https://dle.rae.es/chup%C3%B3ptero) |

## Lote 343

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chirimbolo` | Se explican directamente sus sentidos de objeto extraño, redondo y de utensilio o cosa parecida; se conserva el ejemplo con «cacharro». [DLE](https://dle.rae.es/chirimbolo) |
| ES | `chiquilicuatre` | Se cambia la etiqueta «coloquial» por una explicación directa de la persona que arma líos, no piensa antes de actuar o es poco seria. Se añade un sinónimo sencillo y se adapta el ejemplo. [DLE](https://dle.rae.es/chiquilicuatre) |
| ES | `chupacirios` | Se define directamente a la persona muy religiosa que va mucho a la iglesia. Se conserva en lenguaje sencillo que se usa como insulto. [DLE](https://dle.rae.es/chupacirios) |
| ES | `chamar` | Se cambia «entre chamarileros» y «mediante trueque» por una explicación directa del intercambio y una nota sencilla sobre su uso poco frecuente. [DLE](https://dle.rae.es/chamar) |

## Lote 344

| Idioma | ID | Decisión |
|---|---|---|
| ES | `casquivano` | Se explican directamente sus sentidos: actuar sin pensar o cambiar de opinión, y coquetear o tener relaciones breves. Se simplifican los sinónimos y se corrige su ejemplo. [DLE](https://dle.rae.es/casquivano) |
| ES | `cerril` | Se conservan los sentidos de terreno áspero, animal sin domar y persona terca o grosera. Se separan en dos frases y se alinea el ejemplo con «áspero». [DLE](https://dle.rae.es/cerril) |
| ES | `chufletero` | Se sustituye la etiqueta «coloquial» por una explicación directa y se acorta el ejemplo. [DLE](https://dle.rae.es/chufletero) |
| ES | `chirlador` | Se explica directamente cómo habla la persona. «Hoy se usa poco» conserva con palabras sencillas la marca de uso desusado. [DLE](https://dle.rae.es/chirlador) |

## Lote 345

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chirlear` | Se sustituye «dicho de un pájaro» por una explicación directa. El ejemplo conserva el sentido de emitir chillidos. [DLE](https://dle.rae.es/chirlear) |
| ES | `chochear` | Se explica directamente el sentido relacionado con la edad y se conserva el uso informal y el sentido de mostrar mucho cariño. El ejemplo corresponde a este último. [DLE](https://dle.rae.es/chochear) |
| ES | `chulear` | Se conserva que decir piropos es un uso de algunos países y se explican también los sentidos de burlarse, presumir y aprovecharse. [DLE](https://dle.rae.es/chulear) |
| ES | `chivar` | Se sustituye «verbo coloquial» por sentidos directos y se conserva el uso canario. El ejemplo anterior describía sudar, un sentido regional argentino que no estaba en la definición; se alinea ahora con «delatar». [DLE](https://dle.rae.es/chivar) |

## Lote 346

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chochera` | Se cambia la definición circular por una explicación directa y se conserva con palabras sencillas que es informal. El ejemplo y el sinónimo se alinean con la pérdida de claridad mental por la edad. [DLE](https://dle.rae.es/chochera) |
| ES | `chocolateado` | Se elimina «dicho de una cosa» y se explica directamente que tiene chocolate. [DLE](https://dle.rae.es/chocolateado) |
| ES | `chozpar` | Se elimina la etiqueta «verbo intransitivo, dicho de» y se explica directamente qué hace el animal. [DLE](https://dle.rae.es/chozpar) |
| ES | `chulada` | Se simplifica la acepción activa de cosa bonita y su ejemplo. La acepción de belleza personal en Guatemala y México sigue excluida como `chulada-personal-beauty`; no se cuenta como activa. [DLE](https://dle.rae.es/chulada) |
| ES | `chulada-indecent-action` | Se simplifica «acción indecorosa» y se reemplaza «canallada» por «mala acción». Esta es otra ficha activa de «chulada», distinta de la acepción excluida de belleza personal. [DLE](https://dle.rae.es/chulada) |

## Lote 347

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cibelina` | Se cambia la etiqueta «dicho de» por una explicación breve del animal y su piel. Se mantiene «marta cibelina» como nombre exacto y el ejemplo muestra su uso en una prenda. [DLE](https://dle.rae.es/cibelina), [marta cibelina](https://dle.rae.es/marta) |
| ES | `cibo` | Se sustituye «sustantivo masculino desusado» por «comida para animales» y una nota sencilla de que hoy se usa poco. Se elimina «cebo», que no equivale en todos los casos. [DLE](https://dle.rae.es/cibo) |
| ES | `ciclotimico` | Se explica sin repetir «ciclotimia» y se conserva que la palabra puede describir un problema de salud o a una persona que lo tiene. Se simplifica el ejemplo clínico. [DLE](https://dle.rae.es/ciclotímico), [MedlinePlus](https://medlineplus.gov/spanish/ency/article/001550.htm) |
| ES | `cienoso` | Se cambia «dicho de un terreno» y las palabras «cieno», «fangoso» y «cenagoso» por «cubierto de barro o lodo». El ejemplo conserva el mismo camino. [DLE](https://dle.rae.es/cienoso) |

## Lote 348

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ciente` | Se sustituye «sabedor» por «informado» y se conserva con palabras sencillas que la voz se usa poco. Se rehace el ejemplo. [DLE](https://dle.rae.es/ciente) |
| ES | `cimarron` | Se explican en dos frases los sentidos histórico y de animal o planta silvestre. Se ordenan los sinónimos y se alinea el ejemplo con «silvestre». [DLE](https://dle.rae.es/cimarr%C3%B3n) |
| ES | `cimento` | Se simplifica la explicación mineral. Se retira la coletilla que lo presentaba como forma antigua o regional de «cimiento», pues el DLE consultado solo recoge el sentido mineral de «cimento». [DLE](https://dle.rae.es/cimento), [cimiento](https://dle.rae.es/cimiento) |
| ES | `cincuentavo` | Se cambia «dicho de una parte» y «quincuagésima» por «una de las 50 partes iguales»; se alinea el ejemplo. [DLE](https://dle.rae.es/cincuentavo) |
| ES | `cinquena` | Se cambia la referencia circular a «cinqueno» por «quinta en una serie» y se conserva en palabras sencillas que hoy se usa poco. Se elimina «quincena», que la ficha ya marcaba como no equivalente. [DLE](https://dle.rae.es/cinqueno) |
| ES | `ciquiricata` | Se cambia «ademán», «demostración» y «lisonjear» por una explicación directa. Se conserva que es un uso informal y se simplifica el ejemplo. [DLE](https://dle.rae.es/ciquiricata) |

## Lote 349

| Idioma | ID | Decisión |
|---|---|---|
| ES | `circunciso` | Se explica con palabras sencillas el resultado de la circuncisión y se evita la etiqueta «dicho de». Se rehace el ejemplo médico. [DLE](https://dle.rae.es/circunciso) |
| ES | `circunvenir` | Se cambia «estrechar u oprimir con artificio engañoso» por «presionar con engaños». Se conserva con palabras sencillas que hoy se usa poco. [DLE](https://dle.rae.es/circunvenir) |
| ES | `ciscar` | Se indica que el primer sentido se usa en conversaciones informales y que el segundo se expresa con «ciscarse». Se mantienen separados en dos frases breves. El ejemplo muestra el sentido de ensuciar. [DLE](https://dle.rae.es/ciscar) |
| ES | `citano` | Se aclara que se usa junto a «fulano» o «mengano» para hablar de alguien sin nombrarlo. Se acorta la definición y se ajustan sinónimo y ejemplo a ese uso. [DLE](https://dle.rae.es/citano) |
| ES | `citola` | Se acorta la explicación del mecanismo del molino y se conserva el uso antiguo como «cítara». Se toma como referencia la forma acentuada «cítola» del DLE; se mantiene la lista revisada de sinónimos, que no incluye «tarabita». [DLE](https://dle.rae.es/c%C3%ADtola) |
| ES | `citote` | Se explica directamente la citación y se expresa con sencillez que antes también nombraba a quien la llevaba. Se alinea el ejemplo con «citación». [DLE](https://dle.rae.es/citote) |

## Lote 350

| Idioma | ID | Decisión |
|---|---|---|
| ES | `civilidad` | Se explica primero el sentido actual con palabras sencillas; se conserva el sentido antiguo como «ser tacaño o grosero». Se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/civilidad) |
| ES | `civilizador` | Se quitan las etiquetas gramaticales y se explica directamente el uso como adjetivo y como nombre. Se rehacen el primer sinónimo y el ejemplo. [DLE](https://dle.rae.es/civilizador) |
| ES | `civilizar` | Se simplifica el sentido actual y se conserva el uso histórico de imponer a otros pueblos formas de vida consideradas «civilizadas». Se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/civilizar) |
| ES | `civismo` | Se pone primero el sentido actual y se explica el otro como interés por el país. Se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/civismo) |
| ES | `cizalla` | Se explica la herramienta con una comparación conocida y se simplifican el primer sinónimo y el ejemplo. [DLE](https://dle.rae.es/cizalla) |
| ES | `cizanador` | Se sustituye la etiqueta gramatical y «siembra cizaña» por una explicación directa de cómo enfrenta a las personas. [DLE](https://dle.rae.es/ciza%C3%B1ador) |

## Lote 351

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cizanar` | Se quita «verbo transitivo» y la explicación circular «meter cizaña». Se explica como enfrentar a unas personas y se actualizan sinónimos y ejemplo. [DLE](https://dle.rae.es/ciza%C3%B1ar) |
| ES | `cizanear` | Se simplifica «discordia o enemistad» como enfrentar a unas personas. Se corrigen la fuente, la ficha editorial y el ejemplo. [DLE](https://dle.rae.es/ciza%C3%B1ear) |
| ES | `cizanero` | Se quitan las etiquetas gramaticales y se explica directamente qué hace la persona. [DLE](https://dle.rae.es/ciza%C3%B1ero) |
| ES | `clamar` | Se cambia «con vehemencia» por «con fuerza o urgencia» y se aclara el sentido de pedir ayuda a gritos. [DLE](https://dle.rae.es/clamar) |
| ES | `clamor` | Se explica con palabras sencillas el grito colectivo y el uso figurado como protesta. Se actualizan el overlay B15 y la capa final de rebase, además del sinónimo y el ejemplo. [DLE](https://dle.rae.es/clamor) |
| ES | `clamor-1555-2` | Se simplifica «voz que se da con mucha fuerza» como «grito fuerte». Se conserva el ejemplo y se actualiza la capa editorial. [DLE](https://dle.rae.es/clamor) |

## Lote 352

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clamor-1555-3` | Revisada y conservada: la frase corta explica el grito que expresa dolor; sinónimo y ejemplo muestran ese sentido. [DLE](https://dle.rae.es/clamor) |
| ES | `clamoreada` | Se sustituyen las etiquetas gramaticales y las remisiones por dos explicaciones directas; se actualiza el ejemplo. [DLE](https://dle.rae.es/clamoreada) |
| ES | `clamorear` | Se sustituyen «instancias» y «voces lastimeras» por «quejas o gritos»; se explica con claridad el toque de campanas por una muerte. [DLE](https://dle.rae.es/clamorear) |
| ES | `clamoreo` | Se explican directamente las voces repetidas y la petición que molesta; se ajustan el overlay B15, sinónimos y ejemplo. [DLE](https://dle.rae.es/clamoreo) |
| ES | `clamosidad` | Se elimina la remisión circular «cualidad de clamoso» y se explica directamente el uso poco frecuente. Se rehacen sinónimo y ejemplo. [DLE](https://dle.rae.es/clamosidad) |
| ES | `clamoso` | Se quitan las etiquetas y se conservan en palabras sencillas el significado y el uso antiguo. Se alinea sinónimo y ejemplo. [DLE](https://dle.rae.es/clamoso) |

## Lote 353

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clandestino` | Se acorta la explicación y se conserva que puede ser ilegal, pero no siempre. Se corrige el género del ejemplo y se alinea con «oculto». [DLE](https://dle.rae.es/clandestino) |
| ES | `clangor` | Se corrige el sentido: nombra el sonido de una trompeta o un clarín, en especial en textos literarios. Se ajustan el overlay B15, el sinónimo y el ejemplo. [DLE](https://dle.rae.es/clangor) |
| ES | `claqueta` | Se explican con frases cortas las piezas que chocan, su función y la versión electrónica. Se alinea el primer sinónimo con el ejemplo. [DLE](https://dle.rae.es/claqueta) |
| ES | `clarar` | Se sustituye la etiqueta gramatical por el significado directo y se conserva con palabras sencillas que es una palabra antigua y poco usada. [DLE](https://dle.rae.es/clarar) |
| ES | `clarea` | Se quita la etiqueta gramatical y se explican los ingredientes con palabras comunes. Se simplifica el primer sinónimo. [DLE](https://dle.rae.es/clarea) |
| ES | `clarecer` | Se quitan las etiquetas gramaticales y se conserva que es una palabra poco usada. Se retiran sinónimos poco comunes y se actualiza la capa final de rebase. [DLE](https://dle.rae.es/clarecer) |

## Lote 354

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clarete` | Se quita la etiqueta gramatical y se explica directamente como vino tinto de color claro. Se actualiza el ejemplo. [DLE](https://dle.rae.es/clarete) |
| ES | `claretiano` | Se explica directamente su relación con san Antonio María Claret y el uso para nombrar a sus miembros. Se alinean sinónimo y ejemplo. [DLE](https://dle.rae.es/claretiano) |
| ES | `claridad` | Se cambia «cualidad» por una explicación directa de la facilidad para ver o entender. Se actualizan el overlay B15 y el rebase final. [DLE](https://dle.rae.es/claridad) |
| ES | `claridad-frank-remark` | Se sustituye la explicación metalingüística por «comentario sincero» y se ajustan sinónimo y ejemplo en las capas B15 y rebase. [DLE](https://dle.rae.es/claridad) |
| ES | `claridad-light-in-a-space` | Revisada y conservada: la definición explica de forma directa la luz que ilumina un lugar; el ejemplo y el sinónimo corresponden a ese sentido. [DLE](https://dle.rae.es/claridad) |
| ES | `claridad-sharp-perception` | Se sustituye «percibir» por «notar» para explicar la facilidad de entender ideas o notar sensaciones. Se actualizan B15 y el rebase final. [DLE](https://dle.rae.es/claridad) |

## Lote 355

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clarificador` | Se quita la etiqueta gramatical y se explica directamente que algo ayuda a aclarar o explicar. Se alinean sinónimo y ejemplo. [DLE](https://dle.rae.es/clarificador) |
| ES | `clarificar` | Se explican por separado sus usos y se ajusta el ejemplo para que sustituya la palabra por el primer sinónimo, «aclarar». [DLE](https://dle.rae.es/clarificar) |
| ES | `clarifico` | Se cambia la etiqueta de estilo por una explicación directa y se conserva con palabras sencillas que es una palabra antigua. Se renueva el ejemplo. [DLE](https://dle.rae.es/clar%C3%ADfico) |
| ES | `clarin` | Se quita la etiqueta gramatical y se acorta la definición; se conservan los usos como instrumento, sonido del órgano y trompeta militar. [DLE](https://dle.rae.es/clar%C3%ADn) |
| ES | `clarinada` | Se explica directamente el dicho fuera de lugar y se mejora el ejemplo para mostrar ese sentido. [DLE](https://dle.rae.es/clarinada) |
| ES | `clarinada-inappropriate-remark` | Revisada por separado: es otra ficha activa del mismo sentido. Se actualizan la definición y el ejemplo en la capa que la genera. [DLE](https://dle.rae.es/clarinada) |
| ES | `clarinada-clarion-call` | Se simplifica la definición y se conserva que este sentido se usa en el habla informal. Se aclara el ejemplo. [DLE](https://dle.rae.es/clarinada) |

## Lote 356

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clarinete` | Se acorta la definición y se explica cómo se toca el instrumento. Se conservan el sinónimo y el ejemplo, que encajan con el uso. [DLE](https://dle.rae.es/clarinete) |
| ES | `clarion` | Se quita la etiqueta gramatical y se explica con palabras sencillas de qué está hecha esta barra y para qué sirve. [DLE](https://dle.rae.es/clarión) |
| ES | `claroscuro` | Se sustituyen las etiquetas y palabras difíciles por dos frases breves. Se conservan el contraste en una obra, los rasgos opuestos y el uso antiguo; se ajustan sinónimos y ejemplo. [DLE](https://dle.rae.es/claroscuro) |
| ES | `clarucho` | Se explica directamente como algo muy aguado y se conserva con palabras simples que se dice con desprecio. El sinónimo y el ejemplo corresponden. [DLE](https://dle.rae.es/clarucho) |
| ES | `clases-de-refuerzo` | Se acorta la definición y se centra en practicar y repasar. Se cambia el sinónimo por «clases de apoyo» y se alinea el ejemplo. [clase](https://dle.rae.es/clase), [refuerzo](https://dle.rae.es/refuerzo) |
| ES | `clasicismo` | Se sustituyen etiquetas y términos difíciles («Antigüedad grecorromana», «academicismo») por dos frases sencillas sobre el estilo, la forma de crear y la cualidad clásica. Se cambian sinónimo y ejemplo. [DLE](https://dle.rae.es/clasicismo) |

## Lote 357

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clasismo` | Se quita la etiqueta y se explica directamente la discriminación por clase social. Se cambian sinónimo y ejemplo. [DLE](https://dle.rae.es/clasismo) |
| ES | `claudicante` | Se explican por separado sus dos sentidos: ceder ante presión y caminar con dificultad. Se conserva el uso médico en palabras sencillas y se simplifica el ejemplo. [DLE](https://dle.rae.es/claudicante) |
| ES | `claustral` | Se explican directamente los usos relacionados con monasterios, centros educativos y religiosos. Se reemplazan los sinónimos técnicos y se simplifica el ejemplo. [DLE](https://dle.rae.es/claustral) |
| ES | `claustrar` | Se elimina la etiqueta gramatical; se conserva que es una palabra antigua y se explica directamente como rodear un terreno con una valla. [DLE](https://dle.rae.es/claustrar) |
| ES | `clausula` | Se corrige la explicación confusa sobre las firmas y se define la cláusula como una condición escrita. [DLE](https://dle.rae.es/cl%C3%A1usula) |
| ES | `clausula-abusiva` | Se acorta la definición legal y se mantienen el perjuicio, la falta de negociación por separado y la valoración según contrato. Se hacen más claros sinónimos y ejemplo. [BOE, artículo 82](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555&p=20260228&tn=1) |

## Lote 358

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clausura` | Se conserva el sentido de vida religiosa apartada y se explica con palabras sencillas. Se cambian sinónimo y ejemplo. [DLE](https://dle.rae.es/clausura) |
| ES | `clausurar` | Se quita la etiqueta gramatical y se separan sus dos usos: terminar una actividad y cerrar un local. Se acortan definición y ejemplo. [DLE](https://dle.rae.es/clausurar) |
| ES | `clavadora` | Se quita la etiqueta gramatical y se explica directamente qué hace la máquina. Se simplifican sinónimo y ejemplo. [DLE](https://dle.rae.es/clavadora) |
| ES | `clavazon` | Se sustituyen «alguna cosa» y «preparados para ponerlos» por una explicación más corta; se actualizan el overlay B15, el rebase, sinónimo y ejemplo. [DLE](https://dle.rae.es/clavaz%C3%B3n) |
| ES | `clave` | Se cambia la explicación con «cifra» por una frase directa sobre entender un mensaje secreto. Se actualiza el ejemplo en la fuente y el rebase. [DLE](https://dle.rae.es/clave) |
| ES | `clavecin` | Se explica cómo producen sonido sus teclas y cuerdas. Se corrige el ejemplo para que sea natural y se actualiza el rebase. [DLE](https://dle.rae.es/clavec%C3%ADn) |

## Lote 359

| Idioma | ID | Decisión |
|---|---|---|
| ES | `claveque` | Se explica con palabras sencillas que es cuarzo redondeado y tallado; se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/claveque) |
| ES | `clavera` | Se explican el agujero y el molde con palabras sencillas, y se aclara el uso extremeño. Se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/clavera), [mojonera](https://dle.rae.es/mojonera) |
| ES | `claveta` | Se corrige el material: la claveta es una pieza de madera o caña, no de metal. Se simplifican definición, sinónimo y ejemplo. [DLE](https://dle.rae.es/claveta) |
| ES | `clavete` | Se acorta la explicación del sentido de clavo pequeño y se actualizan ejemplo y sinónimo. El DLE actual recoge además un sentido musical; este no corresponde a la ficha revisada. [DLE](https://dle.rae.es/clavete), [diccionario de términos mineros](https://upload.wikimedia.org/wikipedia/commons/d/d5/A_dictionary_of_Spanish%2C_Spanish-American%2C_Portuguese%2C_and_Portuguese-American_mining%2C_metallurgical_and_allied_terms_%28IA_dictionaryspanish00halsrich%29.pdf) |
| ES | `clavetear` | Se quita la etiqueta gramatical y se explican sus usos con frases breves. Se revisan sinónimos y ejemplo. [DLE](https://dle.rae.es/clavetear) |
| ES | `claveteo` | Se sustituye la definición circular por una explicación directa y se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/claveteo) |

## Lote 360

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clavicembalo` | Se precisa que es un instrumento de teclado y cuerdas. El sinónimo y el ejemplo ya eran claros. [DLE](https://dle.rae.es/clavic%C3%A9mbalo) |
| ES | `clavicordio` | Se cambia la explicación del mecanismo por una frase directa sobre cómo produce sonido. Se conserva el uso de «espineta» como instrumento parecido. [DLE](https://dle.rae.es/clavicordio) |
| ES | `clavijera` | Se quitan las etiquetas gramatical y de registro, y se explica el uso de Aragón con palabras sencillas. Se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/clavijera) |
| ES | `clavito` | Se sustituye la explicación metalingüística por «clavo pequeño» y se ajusta el ejemplo. [DLE](https://dle.rae.es/clavito) |
| ES | `clema` | Se quitan la etiqueta técnica y la lista de términos eléctricos. Se explica directamente para qué sirve y se actualizan sinónimo y ejemplo. [DLE](https://dle.rae.es/clema) |
| ES | `clembuterol` | Se quitan la etiqueta de bioquímica y «anabolizante». Se explican directamente los usos y se actualizan sinónimo y ejemplo. [DLE](https://dle.rae.es/clembuterol) |

## Lote 361

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clepsidra` | Se cambia «flujo» por «agua que pasa» y se acortan el ejemplo y su sustitución. [DLE](https://dle.rae.es/clepsidra) |
| ES | `cleptomania` | Se quita la recomendación ajena a la definición y se explica el impulso con palabras sencillas. Se revisan sinónimo y ejemplo. [DLE](https://dle.rae.es/cleptoman%C3%ADa) |
| ES | `cleptomaniaco` | Se cambia la fórmula «dicho de una persona» por una explicación directa y un sinónimo comprensible. [DLE](https://dle.rae.es/cleptoman%C3%ADaco), [cleptómano](https://dle.rae.es/clept%C3%B3mano) |
| ES | `cleptomano` | Se sustituye la etiqueta gramatical por una explicación directa y se alinea el ejemplo con «persona con cleptomanía». [DLE](https://dle.rae.es/clept%C3%B3mano) |
| ES | `clerecia` | Se explican en dos frases los sentidos de grupo y ocupación, y se acorta el ejemplo. [DLE](https://dle.rae.es/clerec%C3%ADa) |
| ES | `clerical` | Se separan el sentido general y el político, y se explica cada uno con palabras sencillas. [DLE](https://dle.rae.es/clerical) |

## Lote 362

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clericato` | Se conserva la marca «poco usado», se explica el sentido directamente y se aclara «clericato de cámara». [DLE](https://dle.rae.es/clericato) |
| ES | `clericatura` | Se sustituye «estado clerical» por una explicación directa y se revisan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/clericatura) |
| ES | `clerigo` | Se quita la etiqueta gramatical y se explica qué órdenes recibe y para qué sirven. [DLE](https://dle.rae.es/cl%C3%A9rigo) |
| ES | `clerizon` | Se explican sus dos sentidos y se conserva la marca de uso antiguo. Se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/cleriz%C3%B3n), [clerizonte](https://dle.rae.es/clerizonte) |
| ES | `clerizonte` | Se explican por separado el sentido despectivo y el uso para quien viste de cura sin ser sacerdote. [DLE](https://dle.rae.es/clerizonte) |
| ES | `clero` | Se conserva la definición breve y se ajustan el sinónimo y el ejemplo para incluir a otros ministros. [DLE](https://dle.rae.es/clero) |

## Lote 363

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cliche` | Se conserva la definición directa del sentido de idea repetida; el sinónimo y el ejemplo son claros y equivalentes. [DLE](https://dle.rae.es/clich%C3%A9) |
| ES | `cliche-photographic-negative` | Se aclara que la imagen tiene luces y sombras invertidas; el ejemplo y «negativo fotográfico» describen el mismo uso. [DLE](https://dle.rae.es/clich%C3%A9) |
| ES | `cliche-printing-plate` | Se conserva la explicación breve y se cambia «molde» por «plancha», que nombra con más precisión la pieza de imprenta; se actualiza el ejemplo. [DLE](https://dle.rae.es/clich%C3%A9) |
| ES | `clientelismo` | Se explica directamente la práctica política y se cambia «patronazgo político» por «intercambio de favores», más fácil; el ejemplo lo sustituye con naturalidad. [DLE](https://dle.rae.es/clientelismo) |
| ES | `clima` | Se acorta la definición y se conserva la diferencia entre el clima habitual de una región y el tiempo de un día; sinónimo y ejemplo encajan. [DLE](https://dle.rae.es/clima) |
| ES | `climaterico` | Se quita «Adjetivo» y se explican por separado sus dos sentidos. El ejemplo usa el sentido de una etapa importante de la vida. [DLE](https://dle.rae.es/climat%C3%A9rico) |

## Lote 364

| Idioma | ID | Decisión |
|---|---|---|
| ES | `climatizador` | Se quitan las etiquetas gramaticales y se explican por separado el uso descriptivo y el aparato. [DLE](https://dle.rae.es/climatizador) |
| ES | `climatizar` | Se reemplaza la definición en inglés y se explica de forma directa cómo se ajustan temperatura y humedad. Se usa «acondicionar» en el ejemplo. [DLE](https://dle.rae.es/climatizar) |
| ES | `climatologia` | Se explican por separado los sentidos de condiciones del clima y estudio del clima; se quitan las etiquetas metalingüísticas. [DLE](https://dle.rae.es/climatolog%C3%ADa) |
| ES | `climograma` | Se cambia «precipitación» por «lluvia» y se explica qué datos muestra el gráfico. [DLE](https://dle.rae.es/climograma) |
| ES | `clin` | Se quita la marca «variante antigua», que no aparece en el DLE, y se explica la forma con la que remite. [DLE](https://dle.rae.es/clin), [crin](https://dle.rae.es/crin) |
| ES | `clinico` | Se simplifica la definición en la capa que la sobrescribía y se ajustan las palabras de ejemplo en la capa editorial posterior. [DLE](https://dle.rae.es/cl%C3%ADnico) |

## Lote 365

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clinker` | Se reemplaza «granulado» por «pequeños trozos» y se explica para qué sirve. Se conserva el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cl%C3%ADnker) |
| ES | `clipeo` | Se quita la etiqueta gramatical y se explican por separado el escudo y la parte de la cabeza del insecto. Esta última acepción se contrasta con un manual universitario de entomología. [DLE](https://dle.rae.es/cl%C3%ADpeo), [manual de entomología de la Universidad de la República](https://www.colibri.udelar.edu.uy/jspui/bitstream/20.500.12008/1301/1/uy24-14805.pdf) |
| ES | `cliquear` | Se conserva: la definición, el sinónimo «pulsar» y el ejemplo son claros y concordantes. [DLE](https://dle.rae.es/cliquear) |
| ES | `clistel` | Se elimina la etiqueta gramatical y se explica con palabras sencillas qué es un enema. Se cambia «clister», poco claro, por «lavativa» en el ejemplo. [DLE](https://dle.rae.es/clistel), [enema](https://dle.rae.es/enema) |
| ES | `clitometro` | Se sustituye «inclinación» por «cuánto se inclina», que expresa la medida con palabras más directas. [DLE](https://dle.rae.es/clit%C3%B3metro) |
| ES | `clitoriano` | Se conserva la definición directa y se cambia el sinónimo por «del clítoris», más breve y fácil de usar en el ejemplo. [DLE](https://dle.rae.es/clitoriano) |

## Lote 366

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clivoso` | Se explica directamente que algo está en cuesta y se conserva, con palabras sencillas, la nota de uso literario del DLE. [DLE](https://dle.rae.es/clivoso) |
| ES | `cloaca` | Se conserva la definición sencilla, el sinónimo «alcantarilla» y el ejemplo, que concuerdan. [DLE](https://dle.rae.es/cloaca) |
| ES | `cloaca-animal-cavity` | Se explican por separado la ubicación y los usos de esta abertura; se cambia «abertura común» por «abertura final» y se adapta el ejemplo. [DLE](https://dle.rae.es/cloaca) |
| ES | `cloaca-filthy-place` | Se conserva: la definición, el sinónimo «pocilga» y el ejemplo son claros y concuerdan. [DLE](https://dle.rae.es/cloaca) |
| ES | `clocar` | Se elimina la etiqueta verbal y se explica directamente el sonido de la gallina. Se conserva «cloquear» como sinónimo y se adapta el ejemplo. [DLE](https://dle.rae.es/clocar) |
| ES | `clonacion` | Se incluyen genes, células y seres vivos, y se explica que el parecido depende del método; se adapta el ejemplo. [DLE](https://dle.rae.es/clonaci%C3%B3n), [clonar](https://dle.rae.es/clonar) |

No se registran exclusiones nuevas en este lote.

## Lote 392

| Idioma | ID | Decisión |
|---|---|---|
| ES | `colicuar` | Se explica directamente que varias sustancias se vuelven líquidas a la vez; se conserva el uso pronominal. [DLE](https://dle.rae.es/colicuar) |
| ES | `colicuecer` | Se reemplaza la remisión circular a «colicuar» por una explicación sencilla. [DLE](https://dle.rae.es/colicuecer), [colicuar](https://dle.rae.es/colicuar) |
| ES | `colidir` | Se explican los sentidos de chocar y frotar; se conserva con palabras simples que es una palabra antigua. El ejemplo deja de hablar de la palabra y muestra una acción. [DLE](https://dle.rae.es/colidir) |
| ES | `coligadura` | Se elimina la explicación por «coligarse» y se define como una unión para lograr algo. El ejemplo usa «alianza». [DLE](https://dle.rae.es/coligadura) |
| ES | `coligarse` | Se explica directamente que varias personas o grupos se unen para lograr algo. [DLE](https://dle.rae.es/coligarse) |
| ES | `colindante` | Se sustituye la definición circular por «que está junto a otro terreno o lugar». [DLE](https://dle.rae.es/colindante) |
| ES | `colindar` | Se explica que dos terrenos comparten un límite; el ejemplo muestra ese sentido. [DLE](https://dle.rae.es/colindar) |
| ES | `colisionar` | Se explican por separado chocar con fuerza y estar en desacuerdo; el ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/colisionar) |

No se registran exclusiones nuevas en este lote.

## Lote 393

| Idioma | ID | Decisión |
|---|---|---|
| ES | `collado` | Se explican por separado la elevación baja y el paso entre montañas; se adapta el ejemplo al primer sentido. [DLE](https://dle.rae.es/collado) |
| ES | `collazo` | Se explican con palabras sencillas los sentidos de hermano de leche, sirviente, palo andaluz y golpe en la nuca. El ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/collazo) |
| ES | `collera` | Se simplifican los sentidos activos y el ejemplo. «Gemelos de camisa» permanece en la fuente base, pero la capa editorial no incluye ese sentido en el runtime. [DLE](https://dle.rae.es/collera) |
| ES | `colmado` | Se explican el adjetivo y los usos como tienda o lugar donde sirven mariscos. El ejemplo muestra el sentido de «lleno». [DLE](https://dle.rae.es/colmado) |
| ES | `colmar` | Se explican por separado llenar hasta rebosar, dar en abundancia y cumplir un deseo. El ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/colmar) |
| ES | `colmenar` | Se explica directamente que es un lugar con colmenas; se adapta el ejemplo al sinónimo. [DLE](https://dle.rae.es/colmenar) |
| ES | `colmenero` | Se explica quién tiene o cuida colmenas; se conserva con palabras simples el sentido antiguo. [DLE](https://dle.rae.es/colmenero) |
| ES | `colodion` | Se explica con palabras sencillas de qué está hecho y para qué se usa. [DLE](https://dle.rae.es/colodi%C3%B3n) |

No se registran exclusiones nuevas de entradas en este lote.

## Lote 394

| Idioma | ID | Decisión |
|---|---|---|
| ES | `colodra` | Se acortan los sentidos de vasija, recipiente para afilar y gran bebedor; se adapta el ejemplo al sentido de ordeñar. [DLE](https://dle.rae.es/colodra) |
| ES | `colofon` | Se explican directamente el final de algo y la nota al final de un libro; se adapta el ejemplo a «remate». [DLE](https://dle.rae.es/colof%C3%B3n) |
| ES | `colofonia` | Se reemplaza la explicación técnica de la resina y se conserva su uso en barnices y arcos. [DLE](https://dle.rae.es/colofonia) |
| ES | `coloide` | Se corrige una capa editorial que ponía una definición en inglés sobre el español; se simplifican la definición y el ejemplo. [DLE](https://dle.rae.es/coloide) |
| ES | `colombianismo` | Se explican con palabras sencillas los usos de palabra, amor por Colombia y condición de colombiano; se corrige el ejemplo para que corresponda al primer sentido. [DLE](https://dle.rae.es/colombianismo) |
| ES | `colombicultura` | Se reemplazan las etiquetas gramaticales por la cría de palomas y las formas de cuidarlas. [DLE](https://dle.rae.es/colombicultura) |
| ES | `colombino` | Se sustituye la etiqueta «adjetivo» por «relacionado con Cristóbal Colón» y se adapta el ejemplo. [DLE](https://dle.rae.es/colombino) |
| ES | `colombofilia` | Se explican la cría, el entrenamiento y las formas de cuidar palomas mensajeras. [DLE](https://dle.rae.es/colombofilia) |

No se registran exclusiones nuevas de entradas en este lote.

## Lote 395

| Idioma | ID | Decisión |
|---|---|---|
| ES | `colombofilo` | Se explican la persona que cría palomas mensajeras y el uso como adjetivo. [DLE](https://dle.rae.es/colomb%C3%B3filo) |
| ES | `colonia` | Se cambia «conjunto de residentes» por una explicación directa de las personas que viven fuera de su país; se actualiza el ejemplo. [DLE](https://dle.rae.es/colonia) |
| ES | `colonial` | Se explica su relación con una colonia y con la época en que otro país la controlaba. [DLE](https://dle.rae.es/colonial) |
| ES | `colonialismo` | Se explica el control de un país sobre otro y la idea que lo defiende. [DLE](https://dle.rae.es/colonialismo) |
| ES | `colonizador` | Se quitan las etiquetas «adjetivo» y «sustantivo»; se explican ambos usos con palabras comunes. [DLE](https://dle.rae.es/colonizador) |
| ES | `colono` | Se sustituye «quien habita» por «persona que vive» y se adapta el ejemplo. [DLE](https://dle.rae.es/colono) |
| ES | `colonoscopia` | Se explica la prueba por lo que hace: mirar el intestino grueso con una cámara. [DLE](https://dle.rae.es/colonoscopia) |
| ES | `coloquial` | Se explica directamente como algo que se usa al hablar de manera informal; se cambia el ejemplo metalingüístico por una situación común. [DLE](https://dle.rae.es/coloquial) |

No se registran exclusiones nuevas de entradas en este lote.

## Lote 396

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coloquio` | Se explican la conversación, la reunión para debatir y el texto en forma de diálogo. Se adapta el ejemplo. [DLE](https://dle.rae.es/coloquio) |
| ES | `colorar` | Se quitan las etiquetas gramaticales; se explican el uso principal y los usos antiguos con palabras sencillas. [DLE](https://dle.rae.es/colorar) |
| ES | `colorete` | Se explica directamente como maquillaje para las mejillas. [DLE](https://dle.rae.es/colorete) |
| ES | `coloridor` | Se sustituye la definición metalingüística por una explicación directa y se conserva que se usa poco. [DLE](https://dle.rae.es/coloridor) |
| ES | `colorimetro` | Se quitan las etiquetas técnicas y el sinónimo inglés; se explica que mide el color de una muestra. [DLE](https://dle.rae.es/color%C3%ADmetro) |
| ES | `colorin` | Se corrige la capa editorial: se retira la acepción de enfermedad de la vid, que no consta en el DLE, y se explican los sentidos recogidos allí. [DLE](https://dle.rae.es/color%C3%ADn) |
| ES | `colorir` | Se explican con palabras sencillas sus dos sentidos y que se usa poco; se quita la nota técnica sobre conjugación. [DLE](https://dle.rae.es/colorir) |
| ES | `colpar` | Se sustituye el ejemplo metalingüístico por uno concreto y se conserva con palabras comunes que es una palabra antigua. [DLE](https://dle.rae.es/colpar) |

No se registran exclusiones nuevas de entradas en este lote.

## Lote 397

| Idioma | ID | Decisión |
|---|---|---|
| ES | `colpe` | Se define directamente como «golpe» y se conserva con palabras sencillas que es una palabra antigua. [DLE](https://dle.rae.es/colpe) |
| ES | `coludir` | Se explica el sentido legal como un acuerdo secreto para perjudicar a otros; se cambia el ejemplo metalingüístico por uno de empresas. [DLE](https://dle.rae.es/coludir) |
| ES | `coludo` | Se explica directamente qué característica tiene el animal y se conserva que el uso varía por país. [DLE](https://dle.rae.es/coludo) |
| ES | `columbio` | Se sustituye la explicación de número atómico por el sentido activo: nombre poco usado del metal niobio. [DLE](https://dle.rae.es/columbio) |
| ES | `columbrar` | Se explican por separado ver algo de lejos y entender algo por sus señales. [DLE](https://dle.rae.es/columbrar) |
| ES | `columbron` | Se cambia la definición de germanía por palabras sencillas y se explica que es una palabra antigua usada por delincuentes. [DLE](https://dle.rae.es/columbr%C3%B3n) |
| ES | `coluna` | Se explica directamente como otra forma, poco usada, de decir «columna»; se cambia el ejemplo metalingüístico por una situación concreta. [DLE](https://dle.rae.es/coluna) |
| ES | `colusion` | Se simplifica la definición en la fuente y en el parche español de `js/data.en.2.js`, que sobrescribía el runtime con una versión extensa. [DLE](https://dle.rae.es/colusi%C3%B3n) |

No se registran exclusiones nuevas de entradas en este lote.

## Lote 398

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coluvie` | Se explican sus sentidos como lugar sucio y grupo de pícaros; se conserva que la palabra se usa poco. [DLE](https://dle.rae.es/coluvie) |
| ES | `comadre` | Se explican sus sentidos de partera, madrina, madre del ahijado, vecina amiga y mujer que une parejas; el ejemplo muestra el uso como partera. [DLE](https://dle.rae.es/comadre) |
| ES | `comanda` | Se define directamente como el pedido que anota el camarero. [DLE](https://dle.rae.es/comanda) |
| ES | `comandancia` | Se explica como la oficina de mando policial o de la Guardia Civil; se alinea también el parche editorial de `js/data.es.2b.js`. [DLE](https://dle.rae.es/comandancia) |
| ES | `comandanta` | Se explican el barco de mando de una flota y el uso familiar para la mujer del comandante. [DLE](https://dle.rae.es/comandanta) |
| ES | `comanditar` | Se sustituye la explicación comercial técnica por aportar dinero a una empresa sin asumir obligaciones comerciales. [DLE](https://dle.rae.es/comanditar) |
| ES | `comanditario` | Se explica como socio que aporta dinero, no dirige la empresa y responde de forma limitada; se alinean el rebase y la corrección de sinónimos. [DLE](https://dle.rae.es/comanditario) |
| ES | `comarcano` | Se define directamente como algo que está cerca de otro lugar. [DLE](https://dle.rae.es/comarcano) |

No se registran exclusiones nuevas en este lote.

## Lote 399

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comarcar` | Se explican sus dos sentidos con palabras directas; se simplifican sinónimos y se cambia el ejemplo al uso de compartir un límite. [DLE](https://dle.rae.es/comarcar) |
| ES | `comatoso` | Se quitan la explicación extensa y la advertencia técnica; se aclaran el coma y la falta de respuesta. Se alinean la corrección y el parche ES de `js/data.en.2.js`. [DLE](https://dle.rae.es/comatoso) |
| ES | `combadura` | Se sustituye «efecto de combar» por una curvatura o deformación concreta; se alinea la capa del rebase y la tarjeta editorial. [DLE](https://dle.rae.es/combadura) |
| ES | `combar` | Se quitan las etiquetas gramaticales; se explican con claridad los usos de curvar algo y curvarse. [DLE](https://dle.rae.es/combar) |
| ES | `combatiente` | Se sustituye la definición metalingüística «que combate» por una persona que participa en una lucha o guerra; se rehacen el ejemplo y el sinónimo. [DLE](https://dle.rae.es/combatiente) |
| ES | `combatividad` | Se explica como ganas de luchar o defender una causa; el ejemplo muestra a trabajadores que defienden sus derechos. [DLE](https://dle.rae.es/combatividad) |
| ES | `combativo` | Se quitan las etiquetas gramaticales y se explica la disposición a luchar o defender ideas; se adapta el ejemplo. [DLE](https://dle.rae.es/combativo) |
| ES | `combeneficiado` | Se sustituye la explicación metalingüística por la de un clérigo que comparte un cargo religioso y sus ingresos; se alinea el parche editorial. [DLE](https://dle.rae.es/combeneficiado) |

No se registran exclusiones nuevas en este lote.

## Lote 400

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comblezo` | Se explican con palabras comunes el rival amoroso y el sentido femenino de mujer que vive con un hombre casado. [DLE](https://dle.rae.es/comblezo) |
| ES | `combluezo` | Se conserva activa como forma antigua: una enmienda histórica de la RAE la documenta, aunque el DLE actual remite a `comblezo`. Se simplifican la definición y el ejemplo. [DLE actual](https://dle.rae.es/combluezo), [enmienda histórica de la RAE](https://webfrl.rae.es/BRAE_DB_PDF/TOMO_LXXI/CCLII/Enmiendas_adiciones_DRAE_15_34.pdf) |
| ES | `comburente` | Se explica como una sustancia que ayuda a que un combustible arda; se conserva el ejemplo del oxígeno con palabras más comunes. [DLE](https://dle.rae.es/comburente) |
| ES | `combustibilidad` | Se explica como la facilidad con que un material puede arder; se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/combustibilidad) |
| ES | `comecandela-persona-que-presume-de-valentia` | Se conserva solo el sentido activo de persona que presume de ser valiente; se indica con lenguaje sencillo que se usa en Cuba. [DLE](https://dle.rae.es/comecandela) |
| ES | `comedero` | Se define como recipiente para comida de animales y se adapta el ejemplo al uso con alpiste. [DLE](https://dle.rae.es/comedero) |
| ES | `comedia` | Se explica como obra de teatro o película que busca hacer reír y suele acabar bien. [DLE](https://dle.rae.es/comedia) |
| ES | `comedia-1555-2` | Se define el sentido activo como un tipo de obra que busca hacer reír; se cambia el sinónimo por una forma más clara. [DLE](https://dle.rae.es/comedia) |

No se registran exclusiones nuevas en este lote. `combluezo` permanece activa por su documentación histórica en la RAE.

## Lote 461

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cordialidad` | Se quita la etiqueta gramatical y se explican por separado el trato amable y la sinceridad al hablar. [DLE](https://dle.rae.es/cordialidad) |
| ES | `cordiforme` | Se quita la etiqueta y se conserva un sinónimo fácil de entender. [DLE](https://dle.rae.es/cordiforme) |
| ES | `cordonazo` | Se quita la etiqueta gramatical y se cambia el ejemplo abstracto por una situación concreta. [DLE](https://dle.rae.es/cordonazo) |
| ES | `cordoncillo` | Se revisa de nuevo la ficha del lote 2 y se sincronizan la fuente y las capas editoriales activas para explicar los sentidos de tela, bordado y moneda. El sentido de arbusto recogido por el DLE no está en la ficha activa. [DLE](https://dle.rae.es/cordoncillo) |
| ES | `corear` | Se quitan la etiqueta verbal y las explicaciones metalingüísticas; se conservan el canto, la recitación y la repetición en grupo. [DLE](https://dle.rae.es/corear) |
| ES | `corego` | Se sustituye la etiqueta gramatical y se explica con palabras sencillas quién pagaba el montaje teatral. [DLE](https://dle.rae.es/corego) |
| ES | `coreo` | Se explican por separado los sentidos de poesía y música sin tecnicismos. [DLE](https://dle.rae.es/coreo) |
| ES | `coreografiar` | Se sustituye la etiqueta verbal por una explicación directa de los pasos de baile. [DLE](https://dle.rae.es/coreografiar) |

Las ocho entradas estaban activas; `cordoncillo` ya constaba en el lote 2. No se añaden exclusiones.

## Lote 460

| Idioma | ID | Decisión |
|---|---|---|
| ES | `corcovado` | Se quita la etiqueta gramatical, se explica con «joroba» y se conservan solo sinónimos claros; se usa un ejemplo con un camello. [DLE](https://dle.rae.es/corcovado) |
| ES | `corcovar` | Se sustituye la etiqueta verbal y se explica cómo queda la cosa que se dobla. [DLE](https://dle.rae.es/corcovar) |
| ES | `corcovear` | Se explica directamente el salto y la postura del animal, y se quita un sinónimo circular. [DLE](https://dle.rae.es/corcovear) |
| ES | `corcoveo` | Se conserva el salto animal, se indica que la palabra se usa en Honduras y Venezuela y se dejan sinónimos claros. [DLE](https://dle.rae.es/corcoveo) |
| ES | `corcovo` | Se explica el salto del animal, se ajusta el ejemplo y se quita un sinónimo poco claro. [DLE](https://dle.rae.es/corcovo) |
| ES | `corcusido` | Se explica como una costura mal hecha, se conserva que es informal y se quita un sinónimo difícil. [DLE](https://dle.rae.es/corcusido) |
| ES | `corcusir` | Se explica directamente cómo se tapa mal un agujero de la ropa; se conserva que es informal. [DLE](https://dle.rae.es/corcusir) |
| ES | `cordelero` | Se explica el oficio con palabras comunes y se cambian los sinónimos difíciles. [DLE](https://dle.rae.es/cordelero) |

Las ocho entradas estaban activas. Se mantiene el alcance de los sentidos activos: `corcovo` conserva el salto animal, sin añadir su uso coloquial para una torcedura; `cordelero` conserva el oficio, sin mezclar el adjetivo ni el uso poco frecuente para un religioso. No se añaden exclusiones.

## Lote 459

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coralino` | Se quita la etiqueta gramatical y se explica directamente como «de coral o parecido a él». [DLE](https://dle.rae.es/coralino) |
| ES | `corambre` | Se conservan las pieles curtidas o sin curtir y se usan palabras comunes. La ficha activa mantiene solo el sentido de conjunto de pieles, no el de recipiente. [DLE](https://dle.rae.es/corambre) |
| ES | `corbachada` | Se explica como un golpe de látigo y se conserva el ejemplo histórico. [DLE](https://dle.rae.es/corbachada) |
| ES | `corbacho` | Se sustituye «cómitre» y «forzados» por una explicación sencilla del castigo en las galeras. [DLE](https://dle.rae.es/corbacho) |
| ES | `corbatin` | Se explican por separado los dos tipos de corbata y cómo se ajustan. [DLE](https://dle.rae.es/corbat%C3%ADn) |
| ES | `corchete` | Se conservan el broche y el signo [ ], y se corrige el ejemplo para que corresponda al sinónimo «broche». [DLE](https://dle.rae.es/corchete) |
| ES | `corcholis` | Se sustituye la etiqueta de interjección por una explicación directa y se sincroniza la corrección persistente. [DLE](https://dle.rae.es/c%C3%B3rcholis) |
| ES | `corcova` | Se corrige la definición para describir la curvatura anormal de la espalda o el pecho; se alinea el ejemplo con ese sentido. [DLE](https://dle.rae.es/corcova) |

Las ocho entradas estaban activas en los índices del runtime. No se añaden exclusiones.

## Lote 458

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coquizar` | Se quita la etiqueta técnica y se explica el proceso con carbón y calor. [DLE](https://dle.rae.es/coquizar) |
| ES | `corajina` | Se conserva que es una palabra de uso informal y se explica como enojo repentino. [DLE](https://dle.rae.es/corajina) |
| ES | `corajoso` | Se explican sus sentidos de enojo y de valentía; se conserva que el segundo es antiguo. [DLE](https://dle.rae.es/corajoso) |
| ES | `corajudo` | Se explican con palabras directas sus sentidos de valentía y de enojo fácil. [DLE](https://dle.rae.es/corajudo) |
| ES | `coralero` | Se quita la etiqueta gramatical y se explica el trabajo con corales. [DLE](https://dle.rae.es/coralero) |
| ES | `coralifero` | Se quita la etiqueta gramatical y se explica directamente que un lugar tiene corales. [DLE](https://dle.rae.es/coral%C3%ADfero) |
| ES | `coralillo` | Se describe la serpiente y se conserva que hay especies venenosas y otras que se les parecen. [DLE](https://dle.rae.es/coralillo), [UNAM](https://tesiunamdocumentos.dgb.unam.mx/ppt2004/0333840/0333840.pdf) |
| ES | `coralina` | Se conserva el sentido textil activo y se explica con palabras comunes. Fabricantes describen la coralina como tela suave y cálida de microfibra de poliéster; el DLE consultado recoge otros sentidos. [Borman Textil](https://bormantextil.com/tela-de-coralina), [Ribes & Casals](https://www.ribescasals.com/collections/telas-coralina), [DLE](https://dle.rae.es/coralino) |

Las ocho entradas estaban activas en el runtime. No se añaden exclusiones.

## Lote 457

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coptico` | Se explica directamente como propio de los coptos y se retira una paráfrasis repetida. [DLE](https://dle.rae.es/c%C3%B3ptico) |
| ES | `copto` | Se simplifican sus sentidos de pertenencia y de lengua antigua. [DLE](https://dle.rae.es/copto) |
| ES | `copudo` | Se quita la etiqueta gramatical y se explica la copa frondosa del árbol. [DLE](https://dle.rae.es/copudo) |
| ES | `copula` | Se quitan las etiquetas y se conservan los sentidos de unión, relación sexual y gramática. [DLE](https://dle.rae.es/c%C3%B3pula) |
| ES | `copular` | Se sustituye la etiqueta verbal por «unirse sexualmente» y se simplifica el ejemplo. [DLE](https://dle.rae.es/copular) |
| ES | `copyright` | Se explican por separado el derecho de autor y el aviso que lo señala. [DLE](https://dle.rae.es/copyright) |
| ES | `coqueteria` | Se explican sus sentidos de cuidado personal y de intento de atraer a alguien. [DLE](https://dle.rae.es/coqueter%C3%ADa) |
| ES | `coqueto` | Se simplifica la definición y se sincronizan la fuente editorial y la corrección persistente. [DLE](https://dle.rae.es/coqueto) |

Las ocho entradas estaban activas en el runtime. No se añaden exclusiones.

## Lote 456

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coposesor` | Se explica como persona que posee algo junto con otra y se mejora el ejemplo. [DLE](https://dle.rae.es/coposesor) |
| ES | `copresidente` | Se quita la etiqueta gramatical y se explica que comparte el cargo con otra persona. [DLE](https://dle.rae.es/copresidente) |
| ES | `coproducir` | Se sustituye la etiqueta gramatical por una explicación directa de producir una obra en colaboración. [DLE](https://dle.rae.es/coproducir) |
| ES | `coprofagia` | Se reemplaza «ingestión» por «comer» y se conservan los casos en animales y personas. [DLE](https://dle.rae.es/coprofagia) |
| ES | `coprofago` | Se quitan las etiquetas gramaticales y se explica como animal que come excrementos. [DLE](https://dle.rae.es/copr%C3%B3fago) |
| ES | `coprolito` | Se simplifica la definición y se conservan sus sentidos de fósil y de masa endurecida en el intestino. [DLE](https://dle.rae.es/coprolito) |
| ES | `coprologico` | Se cambia la explicación metalingüística por una referencia directa al análisis de las heces. [DLE](https://dle.rae.es/coprol%C3%B3gico) |
| ES | `coprotagonizar` | Se simplifica la definición y el ejemplo para indicar que dos personas comparten un papel principal. [DLE](https://dle.rae.es/coprotagonizar) |

Las ocho entradas estaban activas en el runtime. No se añaden exclusiones.

## Lote 455

| Idioma | ID | Decisión |
|---|---|---|
| ES | `copion` | Se explica que copia o imita a otros y se conserva el tono despectivo con palabras sencillas. [DLE](https://dle.rae.es/copi%C3%B3n) |
| ES | `copiosidad` | Se cambia la definición a «gran cantidad» y se retiran sinónimos menos claros. [DLE](https://dle.rae.es/copiosidad) |
| ES | `copioso` | Se quitan las etiquetas gramaticales y se explica como algo que hay en gran cantidad. [DLE](https://dle.rae.es/copioso) |
| ES | `copisteria` | Se sustituye la etiqueta gramatical por «lugar» y se revisan sinónimos y ejemplo. [DLE](https://dle.rae.es/copister%C3%ADa) |
| ES | `copla` | Se explican sus sentidos de estrofa y canción en dos frases breves. [DLE](https://dle.rae.es/copla) |
| ES | `copleria` | Se explica directamente como colección de coplas y se ajusta el ejemplo. [DLE](https://dle.rae.es/copler%C3%ADa) |
| ES | `coplon` | Se conserva el sentido despectivo y su uso más frecuente en plural. [DLE](https://dle.rae.es/copl%C3%B3n) |
| ES | `copon` | Se quita la etiqueta gramatical y se explica el uso del vaso en la misa. [DLE](https://dle.rae.es/cop%C3%B3n) |

Las ocho entradas estaban activas en el runtime. No se añaden exclusiones.

## Lote 454

| Idioma | ID | Decisión |
|---|---|---|
| ES | `copetudo` | Se explican sus sentidos de copete y persona presumida; se expresa el uso coloquial como «tono informal». [DLE](https://dle.rae.es/copetudo) |
| ES | `copiador` | Se explica qué copia o sirve para copiar y se distingue el libro copiador. Se retira «reproductor», que no encaja con los sentidos. [DLE](https://dle.rae.es/copiador) |
| ES | `copiante` | Se conserva que es una palabra antigua y se explica con «copista». [DLE](https://dle.rae.es/copiante) |
| ES | `copilador` | Se sustituye la etiqueta gramatical por una explicación directa de quien reúne textos. [DLE](https://dle.rae.es/copilador) |
| ES | `copilar` | Se quita la etiqueta gramatical y se explica como reunir textos en una obra. [DLE](https://dle.rae.es/copilar) |
| ES | `copina` | Se conserva que es una voz poco usada en México y se aclara que la piel se saca de una pieza. [DLE](https://dle.rae.es/copina) |
| ES | `copinar` | Se conserva que es una voz poco usada en México y se explica cómo se quita la piel. [DLE](https://dle.rae.es/copinar) |
| ES | `copino` | Se explica el sentido activo de medida local para materiales sueltos. El DLE también recoge, como desusado, el sentido de vaso pequeño. [DLE](https://dle.rae.es/copino) |

Las ocho entradas estaban activas en el runtime. No se añaden exclusiones.

## Lote 453

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coordinativo` | Se quita la etiqueta gramatical y se explica con palabras directas. Se ajustan el sinónimo y los ejemplos. [DLE](https://dle.rae.es/coordinativo) |
| ES | `copar` | Se conservan sus sentidos de ocupar puestos, apostar y capturar por sorpresa, con frases más sencillas. [DLE](https://dle.rae.es/copar) |
| ES | `cope` | Se cambia «espesa o tupida» por «más cerrada» y se simplifica el ejemplo. [DLE](https://dle.rae.es/cope) |
| ES | `copear` | Se mantiene su significado activo y se hacen más naturales los ejemplos. [DLE](https://dle.rae.es/copear) |
| ES | `copela` | Se conserva su uso para separar metales y se retira un sinónimo técnico poco claro. [DLE](https://dle.rae.es/copela) |
| ES | `copelar` | Se quitan las etiquetas gramaticales y se explican sus dos usos con frases breves. [DLE](https://dle.rae.es/copelar) |
| ES | `copeo` | Se sustituye «acción y efecto de» por una explicación directa y se aclaran los sinónimos. [DLE](https://dle.rae.es/copeo) |
| ES | `copete` | Se explican sus cuatro sentidos activos con palabras sencillas y en dos frases. [DLE](https://dle.rae.es/copete) |

Las ocho entradas estaban activas en el runtime. No se añaden exclusiones.

## Lote 452

| Idioma | ID | Decisión |
|---|---|---|
| ES | `convite` | Se explican sus sentidos de invitación y comida ofrecida con frases cortas. Se retira un sinónimo menos común. [DLE](https://dle.rae.es/convite) |
| ES | `conviviente` | Se elimina la etiqueta gramatical y se explica como persona que vive con otra. Se usa una frase más clara en el ejemplo. [DLE](https://dle.rae.es/conviviente) |
| ES | `convivio` | Se simplifica a una comida o reunión festiva para celebrar algo. [DLE](https://dle.rae.es/convivio) |
| ES | `convulsivo` | Se reemplaza la etiqueta gramatical por una explicación directa sobre la convulsión y sus movimientos. Se retira un sinónimo poco claro. [DLE](https://dle.rae.es/convulsivo) |
| ES | `convulso` | Se explican sus dos sentidos: sufrir convulsiones y estar muy agitado. [DLE](https://dle.rae.es/convulso) |
| ES | `conon` | Se conserva con una nota sencilla de que es una palabra vulgar y se simplifican los sinónimos. [DLE](https://dle.rae.es/co%C3%B1%C3%B3n) |
| ES | `cooptar` | Se explica como elegir a una persona para un puesto vacante mediante el voto de quienes ya forman parte del grupo. [DLE](https://dle.rae.es/cooptar) |
| ES | `coordenado` | Se reemplaza la explicación técnica por una línea, eje o plano que ayuda a localizar un punto. Se actualiza también la corrección persistente. [DLE](https://dle.rae.es/coordenado) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones, los sinónimos y los ejemplos se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`; `coordenado` también se actualiza en `synonym-corrections-es.json` y en la actualización de rebase.
## Lote 451

| Idioma | ID | Decisión |
|---|---|---|
| ES | `convencionalismo` | Se separan el sentido de costumbre aceptada y el uso filosófico. Se reemplazan frases técnicas por palabras comunes. [DLE](https://dle.rae.es/convencionalismo) |
| ES | `convenir` | Se explican por separado los sentidos de acordar algo, estar de acuerdo y resultar útil o adecuado. [DLE](https://dle.rae.es/convenir) |
| ES | `conventual` | Se elimina la etiqueta gramatical y se explica directamente que algo pertenece a un convento o a quienes viven allí. [DLE](https://dle.rae.es/conventual) |
| ES | `conversable` | Se reemplazan «tratable» y «comunicativo» por una explicación concreta y un sinónimo común. [DLE](https://dle.rae.es/conversable) |
| ES | `convexo` | Se cambia «se abomba» por «se curva hacia fuera» y se ajusta el ejemplo al sinónimo. [DLE](https://dle.rae.es/convexo) |
| ES | `convidado` | Se sustituye la etiqueta gramatical por «persona invitada» y se simplifican los contextos. [DLE](https://dle.rae.es/convidado) |
| ES | `convidador` | Se explica directamente que es una persona que invita a otras y se ajusta el ejemplo. [DLE](https://dle.rae.es/convidador) |
| ES | `convidar` | Se separan los sentidos de invitar y ofrecer algo. Se retira un sinónimo poco común. [DLE](https://dle.rae.es/convidar) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones, los sinónimos y los ejemplos se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`.
## Lote 450

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contumelioso` | Se explica con dos palabras comunes que algo resulta ofensivo o insultante. Se simplifican los sinónimos. [DLE](https://dle.rae.es/contumelioso) |
| ES | `conturbado` | Se cambia la lista de adjetivos difíciles por «inquieto o confuso» y se ajusta el ejemplo. [DLE](https://dle.rae.es/conturbado) |
| ES | `conturbar` | Se explica directamente que es inquietar o alterar a alguien. [DLE](https://dle.rae.es/conturbar) |
| ES | `contusionar` | Se explica que es causar una lesión al golpear o apretar el cuerpo, sin herida abierta. [DLE](https://dle.rae.es/contusionar) |
| ES | `contuso` | Se cambia la explicación médica por una frase directa sobre una lesión causada por un golpe. [DLE](https://dle.rae.es/contuso) |
| ES | `convaleciente` | Se elimina la etiqueta gramatical y se explica que es una persona que se recupera. [DLE](https://dle.rae.es/convaleciente) |
| ES | `convalidar` | Se separan sus sentidos académico y legal con frases cortas. [DLE](https://dle.rae.es/convalidar) |
| ES | `convector` | Se explica el aparato como un calefactor que mueve el aire y se aclara su uso en física. [DLE](https://dle.rae.es/convector) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones, los sinónimos y los ejemplos se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`.
## Lote 449

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contribuidor` | Se explica como la persona que aporta algo a una causa o proyecto y se retira un sinónimo ambiguo. [DLE](https://dle.rae.es/contribuidor) |
| ES | `contribular` | Se conserva que es una palabra antigua y se explica con palabras comunes que causa tristeza o angustia. Se corrige el sinónimo del ejemplo. [DLE](https://dle.rae.es/contribular) |
| ES | `contristar` | Se explica que significa entristecer a alguien y se aclara su uso pronominal. Se sincronizan los sinónimos de la capa de correcciones. [DLE](https://dle.rae.es/contristar) |
| ES | `contrito` | Se cambia «haber obrado mal» por «haber hecho algo malo» y se retira un sinónimo menos común. [DLE](https://dle.rae.es/contrito) |
| ES | `controvertible` | Se sustituye la explicación gramatical por «se puede discutir o poner en duda». Se sincronizan los sinónimos de la capa de correcciones. [DLE](https://dle.rae.es/controvertible) |
| ES | `controvertir` | Se explica directamente que es discutir una afirmación o argumento y defender otra opinión. Se hace coincidir el ejemplo con un sinónimo sencillo. [DLE](https://dle.rae.es/controvertir) |
| ES | `contubernio` | Se explican por separado el acuerdo censurable y la vida en pareja de personas no casadas. Se conserva el tono crítico con palabras sencillas. [DLE](https://dle.rae.es/contubernio) |
| ES | `contumelia` | Se explica como un insulto grave dicho cara a cara y se ajusta el ejemplo a ese uso. [DLE](https://dle.rae.es/contumelia) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones, los sinónimos y los ejemplos se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`; los sinónimos de `contristar` y `controvertible` también se sincronizan en `synonym-corrections-es.json`.
## Lote 448

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contrapuesto` | Se explica directamente que algo está puesto en contra de otra cosa y se aclara que es una forma de «contraponer». [DLE](https://dle.rae.es/contrapuesto) |
| ES | `contrariar` | Se explican en dos frases los sentidos de oponerse a lo que alguien quiere y disgustar. [DLE](https://dle.rae.es/contrariar) |
| ES | `contrariedad` | Se aclaran por separado el problema que dificulta lograr algo y la oposición entre dos cosas. [DLE](https://dle.rae.es/contrariedad) |
| ES | `contrasellar` | Se sustituye la etiqueta verbal y la explicación técnica por poner otro sello. Se ajusta el ejemplo. [DLE](https://dle.rae.es/contrasellar) |
| ES | `contrasello` | Se explica el sello pequeño y la marca que deja; se conserva la protección frente a copias falsas. [DLE](https://dle.rae.es/contrasello) |
| ES | `contrastar` | Se explican sus sentidos de mostrar diferencias y comprobar que algo sea auténtico o correcto. [DLE](https://dle.rae.es/contrastar) |
| ES | `contrasto` | Se conserva que es una palabra antigua y se explica directamente quién es un «contrasto». [DLE](https://dle.rae.es/contrasto) |
| ES | `contraventana` | Se explica qué parte de la ventana cubre y para qué sirve con palabras directas. Se ajustan sinónimos y ejemplo. [DLE](https://dle.rae.es/contraventana) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones, los sinónimos y los ejemplos se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`.
## Lote 447

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contrapartida` | Se aclara la idea de compensar y se explica con palabras sencillas el sentido contable. [DLE](https://dle.rae.es/contrapartida) |
| ES | `contrapas` | Se cambia la explicación gramatical por una frase directa sobre el paso de baile. [DLE](https://dle.rae.es/contrap%C3%A1s) |
| ES | `contrapelo` | Se explica la locución «a contrapelo» y sus dos sentidos: ir contra el pelo y actuar contra lo habitual. [DLE](https://dle.rae.es/contrapelo) |
| ES | `contrapeso` | Se resumen sus sentidos de peso que equilibra y de algo que compensa o modera. Se retira un sinónimo poco claro. [DLE](https://dle.rae.es/contrapeso) |
| ES | `contrapicado` | Se explica la toma de cámara desde abajo y se ajusta el ejemplo. [DLE](https://dle.rae.es/contrapicado) |
| ES | `contraponer` | Se explican por separado los usos de comparar y poner algo contra otra cosa. [DLE](https://dle.rae.es/contraponer) |
| ES | `contraportada` | Se describe directamente la parte de atrás de un libro y se aclara el ejemplo. [DLE](https://dle.rae.es/contraportada) |
| ES | `contrapropuesta` | Se cambia la explicación larga por una propuesta que responde a otra y busca sustituirla. [DLE](https://dle.rae.es/contrapropuesta) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones, los sinónimos y los ejemplos se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`.
## Lote 446

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contrahacer` | Se explican con frases breves los sentidos de copiar, falsificar, imitar y fingir. [DLE](https://dle.rae.es/contrahacer) |
| ES | `contrahecho` | Se aclara el sentido de cuerpo torcido o encorvado y se conserva el uso como forma de «contrahacer». Se ajusta el ejemplo y se deja un sinónimo claro. [DLE](https://dle.rae.es/contrahecho) |
| ES | `contraindicar` | Se reemplaza la explicación larga por dos frases sobre algo que puede hacer daño en ciertos casos. [DLE](https://dle.rae.es/contraindicar) |
| ES | `contraluz` | Se corrige al español una definición inglesa que persistía en las capas editoriales y se explican sus dos sentidos. [DLE](https://dle.rae.es/contraluz) |
| ES | `contramarca` | Se acorta la definición y se conservan los usos de distinguir objetos, indicar el pago de un impuesto y marcar monedas o medallas. [DLE](https://dle.rae.es/contramarca) |
| ES | `contramarcar` | Se explica directamente que es poner una segunda marca y se ajusta el ejemplo del sinónimo. [DLE](https://dle.rae.es/contramarcar) |
| ES | `contraoferta` | Se reemplaza la explicación larga por una oferta que responde a otra anterior. [DLE](https://dle.rae.es/contraoferta) |
| ES | `contraorden` | Se explica que es una orden que cambia o anula otra anterior. Se usa un sinónimo más claro en el ejemplo. [DLE](https://dle.rae.es/contraorden) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las fichas se sincronizan en las fuentes canónicas y el overlay español de `js/data.en.2.js`; la definición de `contraluz` también se corrige en `rebase-merge-09fc.json` y `synonym-corrections-es.json`.
## Lote 445

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contracultural` | Se explica como algo propio de un movimiento que rechaza las ideas aceptadas. Se conserva el sinónimo más claro. [DLE](https://dle.rae.es/contracultural) |
| ES | `contracurva` | Se quita la etiqueta gramatical y se explica directamente que la curva va en sentido contrario a la anterior. [DLE](https://dle.rae.es/contracurva) |
| ES | `contradictor` | Se explican por separado el uso para describir a alguien y el nombre de quien contradice. Se retiran sinónimos poco comunes. [DLE](https://dle.rae.es/contradictor) |
| ES | `contraejemplo` | Se explica con palabras directas que un contraejemplo demuestra que una regla no siempre se cumple. Se ajustan el sinónimo y los ejemplos. [DLE](https://dle.rae.es/contraejemplo) |
| ES | `contrafacer` | Se conserva que es una palabra antigua y se explican por separado sus sentidos de falsificar e ir contra una regla. [DLE](https://dle.rae.es/contrafacer) |
| ES | `contrafigura` | Se acorta la explicación del parecido y se conserva el uso teatral. Se mantienen el sinónimo y el ejemplo de la escena peligrosa. [DLE](https://dle.rae.es/contrafigura) |
| ES | `contrafuego` | Se acorta la explicación del fuego que detiene otro incendio y se corrige la capa que retiraba «contracandela». [DLE](https://dle.rae.es/contrafuego) |
| ES | `contraguardia` | Se explica su función de protección y se aclara «baluarte» con palabras sencillas. [DLE](https://dle.rae.es/contraguardia) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones y ejemplos se sincronizan en `js/data.es.js` y en el overlay español de `js/data.en.2.js`; los sinónimos de `contradictor` y `contrafigura` también se actualizan en `rebase-merge-09fc.json`, y los de `contrafuego` en `synonym-corrections-es.json`.
## Lote 444

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contorsionarse` | Se quita la etiqueta verbal y se explica el giro forzado del cuerpo. Se conserva «retorcerse» y se mantiene la situación de la acróbata. [DLE](https://dle.rae.es/contorsionarse) |
| ES | `contraataguia` | Se explica como una barrera que refuerza otra y frena el agua. Se simplifican los sinónimos y se conserva el ejemplo de instalación. [DLE](https://dle.rae.es/contraatagu%C3%ADa) |
| ES | `contrabalancear` | Se explican por separado el equilibrio de una balanza y la compensación de una fuerza o un efecto. Se simplifica el ejemplo. [DLE](https://dle.rae.es/contrabalancear) |
| ES | `contracara` | Se retira el sentido de reverso físico, que no corresponde a la ficha del DLE. Se define como aspecto opuesto o negativo y se adapta el sinónimo. [DLE](https://dle.rae.es/contracara) |
| ES | `contrachapado` | Se acorta la explicación del tablero y se conservan las capas pegadas y las fibras cruzadas. Se elimina el sinónimo en inglés. [DLE](https://dle.rae.es/contrachapado) |
| ES | `contracorriente` | Se explican por separado la corriente opuesta y el sentido de «a contracorriente». Se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/contracorriente) |
| ES | `contractil` | Se quita la etiqueta gramatical y se explica directamente que algo puede contraerse. Se corrige el ejemplo para que coincida con el sinónimo. [DLE](https://dle.rae.es/contr%C3%A1ctil) |
| ES | `contracultura` | Se explican por separado el movimiento social y sus ideas y prácticas. Se conserva «cultura alternativa» y se adapta el ejemplo. [DLE](https://dle.rae.es/contracultura) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones y ejemplos se sincronizan en `js/data.es.js` y en el overlay español de `js/data.en.2.js`.
## Lote 443

| Idioma | ID | Decisión |
|---|---|---|
| ES | `continuismo` | Se simplifica como mantener una situación y evitar cambios. Se actualizan los sinónimos y el ejemplo. [DLE](https://dle.rae.es/continuismo) |
| ES | `contonearse` | Se reemplaza la explicación metalingüística por el movimiento del cuerpo al andar. Se adapta el ejemplo y se conserva un sinónimo sencillo. [DLE](https://dle.rae.es/contonear) |
| ES | `contoneo` | Se define como movimiento del cuerpo al andar. Se sustituye la lista de sinónimos por «balanceo» y se rehace el ejemplo. [DLE](https://dle.rae.es/contoneo) |
| ES | `contorcerse` | Se retiran la etiqueta verbal y «contorsionarse»; se explica el movimiento forzado y se adapta el ejemplo al sinónimo «retorcerse». [DLE](https://dle.rae.es/contorcerse) |
| ES | `contornado` | Se explica hacia qué lado mira el animal del escudo. Se quita «alterado», que no describe este sentido, y se simplifica el ejemplo. [DLE](https://dle.rae.es/contornado) |
| ES | `contornar` | Se quita la etiqueta verbal y se explica directamente la acción de rodear un lugar por el borde. Se simplifica el ejemplo. [DLE](https://dle.rae.es/contornar), [contornear](https://dle.rae.es/contornear) |
| ES | `contornear` | Se quita la etiqueta verbal y se explica directamente el sentido de rodear un lugar o seguir su borde. Se adapta el ejemplo. [DLE](https://dle.rae.es/contornear) |
| ES | `contorneo` | Se explican por separado dibujar el borde de una figura y rodear un lugar. Se retiran sinónimos de movimiento corporal que el DLE no recoge para esta palabra. [DLE](https://dle.rae.es/contorneo), [contornear](https://dle.rae.es/contornear) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones y ejemplos se sincronizan en `js/data.es.js` y en el overlay español de `js/data.en.2.js`; los sinónimos de `contoneo` también se actualizan en `synonym-corrections-es.json` y `rebase-merge-09fc.json`.
## Lote 442

| Idioma | ID | Decisión |
|---|---|---|
| ES | `contero` | Se quita la etiqueta técnica y se explica la moldura con palabras concretas. Se adapta el ejemplo a «moldura de cuentas». [DLE](https://dle.rae.es/contero) |
| ES | `contertulio` | Se sustituye la etiqueta gramatical por una explicación directa. Se conserva el sinónimo más claro y su ejemplo. [DLE](https://dle.rae.es/contertulio) |
| ES | `contestable` | Se explican por separado los sentidos de poder discutirse y poder recibir respuesta. Se simplifican los sinónimos y los ejemplos. [DLE](https://dle.rae.es/contestable) |
| ES | `conteston` | Se explica directamente la forma de responder y se retira una nota de registro que no aporta claridad. Se rehace el ejemplo. [DLE](https://dle.rae.es/contest%C3%B3n) |
| ES | `contextual` | Se quita la etiqueta gramatical y se explica la relación con la situación. Se adapta el ejemplo y el sinónimo. [DLE](https://dle.rae.es/contextual) |
| ES | `contextualizar` | Se quita la etiqueta verbal y se explica cómo añadir información para entender algo. Se emparejan los ejemplos. [DLE](https://dle.rae.es/contextualizar) |
| ES | `contextura` | Se explican por separado la unión de las partes y la forma del cuerpo. Se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/contextura) |
| ES | `contiguidad` | Se explica la cercanía entre dos cosas, se quita un sinónimo repetido y se corrige «contigüidad» en el ejemplo. El ID interno se mantiene; el DLE recoge la forma con diéresis. [DLE](https://dle.rae.es/contiguidad), [contigüidad](https://dle.rae.es/contig%C3%BCidad) |

No se registran exclusiones nuevas. Las ocho entradas siguen activas. Las definiciones se sincronizan en `js/data.es.js` y en el overlay español de `js/data.en.2.js`; `contestón` también en `rebase-merge-09fc.json`, y los sinónimos de `contestable` en `synonym-corrections-es.json`.

## Lote 441

| Idioma | ID | Decisión |
|---|---|---|
| ES | `consustanciarse` | Se explica directamente como identificarse mucho y se conserva la variante escrita con «b». Se adapta el ejemplo. [DLE](https://dle.rae.es/consustanciarse) |
| ES | `contaminador` | Se sustituye la etiqueta gramatical por el significado directo y se retira el uso como sustantivo, que el DLE no recoge en esta entrada. Se conserva «contaminante». [DLE](https://dle.rae.es/contaminador) |
| ES | `contemporaneidad` | Se explica con palabras directas que dos hechos ocurren en la misma época. Se mantienen sinónimos y ejemplo. [DLE](https://dle.rae.es/contemporaneidad) |
| ES | `contemporizador` | Se cambia la explicación circular por una frase directa sobre adaptarse a otros para evitar problemas. [DLE](https://dle.rae.es/contemporizador), [contemporizar](https://dle.rae.es/contemporizar) |
| ES | `contemporizar` | Se simplifica «acomodarse al gusto o dictamen ajeno» y se adapta el ejemplo a «transigir». [DLE](https://dle.rae.es/contemporizar) |
| ES | `contender` | Se explican por separado la lucha o competición y el debate. Se conserva el ejemplo deportivo con «competir». [DLE](https://dle.rae.es/contender) |
| ES | `contentadizo` | Se sustituyen las etiquetas gramaticales por una explicación directa y se rehace el ejemplo. Se conserva el sentido de «mal contentadizo». [DLE](https://dle.rae.es/contentadizo) |
| ES | `contera` | Se acortan los sentidos del protector y los remates, manteniendo cañón, estribillo y sextina. Se sincronizan el overlay editorial y el rebase. [DLE](https://dle.rae.es/contera) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.

## Lote 440

| Idioma | ID | Decisión |
|---|---|---|
| ES | `constrinir` | Se conserva que es una forma antigua de «constreñir» y se explican con verbos sencillos sus sentidos. Se usa «obligar» en el ejemplo. [DLE](https://dle.rae.es/constri%C3%B1ir), [constreñir](https://dle.rae.es/constre%C3%B1ir) |
| ES | `constructo` | Se quitan las etiquetas técnicas y se explican por separado el concepto y su uso en psicología. Se acorta el ejemplo y se cambia el sinónimo. [DLE](https://dle.rae.es/constructo) |
| ES | `consubstanciarse` | Se explica la variante ortográfica y se sustituye «identificarse íntimamente» por palabras directas. Se ajusta el ejemplo. [DLE](https://dle.rae.es/consustanciarse) |
| ES | `consuegro` | Se explica la relación familiar y se retiran «coterráneo» y «paisano», que no significan lo mismo. Se cambia el ejemplo al sinónimo. [DLE](https://dle.rae.es/consuegro) |
| ES | `consueta` | Se quitan las etiquetas gramaticales y se explican el apuntador de teatro, los rezos de ciertos días y las reglas de algunas iglesias. Se adapta el ejemplo. [DLE](https://dle.rae.es/consueta) |
| ES | `consueto` | Se explica directamente como algo que se hace por costumbre o es habitual. Se conserva que es una palabra poco usada y se retira el sentido eclesiástico, que el DLE recoge en la entrada distinta «consueta». [DLE](https://dle.rae.es/consueto), [consueta](https://dle.rae.es/consueta) |
| ES | `consuntivo` | Se explican con palabras directas sus dos sentidos: el consumo y las enfermedades que debilitan el cuerpo. Se adapta el sinónimo y el ejemplo al uso de gastos. [DLE](https://dle.rae.es/consuntivo) |
| ES | `consustancial` | Se simplifica el sentido general y se aclara el uso de la fe católica. Se conserva el ejemplo con «inherente». [DLE](https://dle.rae.es/consustancial) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.

## Lote 439

| Idioma | ID | Decisión |
|---|---|---|
| ES | `constar` | Se quita la etiqueta verbal y se explican directamente los sentidos de ser cierto, quedar registrado y tener varias partes. Se adapta el ejemplo. [DLE](https://dle.rae.es/constar) |
| ES | `consternar` | Se sustituye «conturbar» por una explicación directa y se simplifica el ejemplo con «entristecer». [DLE](https://dle.rae.es/consternar) |
| ES | `constipado` | Se elimina la etiqueta gramatical y se define directamente como catarro o resfriado. El parche de sinónimos ya retira «resfrío»; el runtime conserva «resfriado». [DLE](https://dle.rae.es/constipado) |
| ES | `constipar` | Se quita la etiqueta verbal y se explican por separado cerrar los poros y resfriarse. Se conserva la nota sobre la teoría antigua en el ejemplo. [DLE](https://dle.rae.es/constipar) |
| ES | `constituir` | Se sustituyen las etiquetas y las listas gramaticales por los sentidos de formar, crear y asumir una obligación. Se ajusta el ejemplo a «formar». [DLE](https://dle.rae.es/constituir) |
| ES | `constitutivo` | Se elimina la etiqueta gramatical y se explica que algo forma parte esencial de otra cosa y ayuda a distinguirla. Se adapta el ejemplo a «esencial». [DLE](https://dle.rae.es/constitutivo) |
| ES | `constrictivo` | Se sustituyen «constriñe» y «coercitivo» por palabras directas; se conservan el sentido general y el fonético con un ejemplo claro. [DLE](https://dle.rae.es/constrictivo) |
| ES | `constringir` | Se explica directamente como una palabra antigua para obligar, apretar o limitar. Se reemplaza el ejemplo metalingüístico por uno concreto. [DLE](https://dle.rae.es/constringir) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.

## Lote 438

| Idioma | ID | Decisión |
|---|---|---|
| ES | `consiervo` | Se quita la etiqueta gramatical y se explica de forma directa que es un esclavo que sirve al mismo amo que otros. Se simplifica el ejemplo. [DLE](https://dle.rae.es/consiervo) |
| ES | `consistir` | Se sustituyen «estribar» y «efecto» por palabras comunes. El ejemplo muestra el uso de estar formado por algo. [DLE](https://dle.rae.es/consistir) |
| ES | `consoldar` | Se conserva con palabras sencillas que es una forma antigua de «consolidar» y se ajusta el ejemplo. [DLE](https://dle.rae.es/consoldar), [consolidar](https://dle.rae.es/consolidar) |
| ES | `consolidado` | Se quita la etiqueta gramatical y se explica directamente que algo se ha vuelto firme o estable. Se mantiene el ejemplo con «establecido». [DLE](https://dle.rae.es/consolidar) |
| ES | `consome` | Se elimina la etiqueta gramatical y se define directamente como caldo concentrado de carne. Se conserva el ejemplo. [DLE](https://dle.rae.es/consom%C3%A9) |
| ES | `consonante` | Revisada de nuevo porque el parche de rebase restauraba la definición anterior. Se simplifica la definición de sonido y letra, la rima y el uso de «de acuerdo»; se alinean las capas editoriales y el parche. [Lote 208](#lote-208), [DLE](https://dle.rae.es/consonante) |
| ES | `conspicuo` | Se cambian «ilustre» y «sobresaliente» por expresiones directas para sus sentidos de fama, importancia y visibilidad. Se conserva el ejemplo. [DLE](https://dle.rae.es/conspicuo) |
| ES | `constable` | Se simplifica la definición y se conserva el uso policial y el cargo histórico. Para el sentido policial se consulta Collins, pues el DLE recoge otro uso español desusado. [Collins](https://www.collinsdictionary.com/dictionary/english/constable), [DLE](https://dle.rae.es/constable) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.

## Lote 437

| Idioma | ID | Decisión |
|---|---|---|
| ES | `consanguinidad` | Se sustituye la etiqueta gramatical por «parentesco de sangre» y se simplifica el ejemplo. [DLE](https://dle.rae.es/consanguinidad) |
| ES | `conseja` | Se explica directamente como cuento antiguo; se quita «patraña» y se adapta el ejemplo al sinónimo. [DLE](https://dle.rae.es/conseja) |
| ES | `consejar` | Se explican sus dos sentidos con palabras sencillas y se conserva que es una palabra antigua. El ejemplo muestra el uso de aconsejar. [DLE](https://dle.rae.es/consejar) |
| ES | `consentidor` | Se elimina la fórmula gramatical y se explica que la persona permite algo que podría impedir. Se acorta el ejemplo. [DLE](https://dle.rae.es/consentidor) |
| ES | `conserjeria` | Se explican por separado el lugar y el trabajo del conserje. Se ajustan los sinónimos y el ejemplo al sentido de lugar. [DLE](https://dle.rae.es/conserjer%C3%ADa) |
| ES | `conservadurismo` | Se quita la etiqueta gramatical y se explican directamente sus sentidos general y político. Se cambia el ejemplo al sinónimo sencillo. [DLE](https://dle.rae.es/conservadurismo) |
| ES | `conservativo` | Se elimina la etiqueta gramatical y se explica directamente qué hace algo conservativo. Se usa «conservador» en el ejemplo. [DLE](https://dle.rae.es/conservativo) |
| ES | `considerador` | Se sustituye la fórmula «que considera» por una explicación directa y se ajusta el ejemplo a «reflexivo». La voz figura en repertorios académicos e históricos. [DLE](https://dle.rae.es/considerador), [Tesoro de los diccionarios históricos de la RAE](https://temporalweb.asale.org/tdhle/considerador) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.

## Lote 436

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conopeo` | Se quitan las etiquetas de género y liturgia, y se explica el velo con palabras conocidas. Se añade una aclaración breve sobre el sagrario y se sustituye «tiempo litúrgico» por una situación concreta. [DLE](https://dle.rae.es/conopeo) |
| ES | `conqueridor` | Se quitan las etiquetas gramaticales y se conserva que es una palabra antigua. La definición y el ejemplo explican directamente que nombra a quien conquista un lugar. [DLE](https://dle.rae.es/conqueridor) |
| ES | `conquiforme` | Se elimina la etiqueta gramatical y se conserva la definición directa «Que tiene forma de concha». Se cambia el sinónimo técnico por una frase sencilla y se alinea el ejemplo. [DLE](https://dle.rae.es/conquiforme) |
| ES | `conquiliologia` | Se quitan las etiquetas gramaticales y «zoología». Se explica qué estudia y se aclara qué son los moluscos con ejemplos. Se elimina «malacología», que nombra un campo más amplio. [DLE](https://dle.rae.es/conquiliolog%C3%ADa) |
| ES | `conquistable` | Se quitan las etiquetas y «asequible» y «obtenible». Se conservan por separado los sentidos de conquistar y de conseguir algo con facilidad. [DLE](https://dle.rae.es/conquistable) |
| ES | `conrear` | Se cambia la explicación técnica por dos usos directos: preparar una tela o un terreno y trabajar la tierra por segunda vez. Se adapta el ejemplo y el término resaltado. [DLE](https://dle.rae.es/conrear) |
| ES | `consabido` | Se quitan las etiquetas y la frase larga sobre quienes comparten una situación. Se conservan sus sentidos de algo ya conocido y de algo habitual; se elimina «consensuado», que no equivale. [DLE](https://dle.rae.es/consabido) |
| ES | `consagrar` | Se quita la etiqueta gramatical y se explican en dos frases sus usos religiosos, de dedicación, fama y reconocimiento oficial. Se acortan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/consagrar) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.
## Lote 435

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conmocionar` | Se eliminan las etiquetas gramaticales y términos difíciles. Se explican por separado causar una impresión fuerte y quedar muy afectado; se ajusta el ejemplo. [DLE](https://dle.rae.es/conmocionar) |
| ES | `conmover` | Se explican directamente los sentidos de afectar mucho y causar ternura o compasión. Se simplifica el ejemplo con «emocionar». [DLE](https://dle.rae.es/conmover) |
| ES | `conmutador` | Se quita la etiqueta gramatical y se explican por separado los sentidos eléctrico y telefónico. Se conserva que el uso telefónico es regional. [DLE](https://dle.rae.es/conmutador) |
| ES | `conmutatriz` | Se quitan las etiquetas gramaticales y técnicas, y se explica directamente el cambio entre corriente alterna y continua. Se acortan el ejemplo y el sinónimo. [DLE](https://dle.rae.es/conmutatriz) |
| ES | `connacional` | Se quitan las etiquetas gramaticales y se define con palabras directas. Se elimina «paisano», que no siempre significa lo mismo, y se acorta el ejemplo. [DLE](https://dle.rae.es/connacional) |
| ES | `connatural` | Se quitan las etiquetas y «innato» e «inherente». Se explica con «propio por naturaleza» y se adapta el ejemplo a «natural». [DLE](https://dle.rae.es/connatural) |
| ES | `connaturalizar` | Se quitan las etiquetas gramaticales y se explican con palabras comunes los sentidos de hacer algo propio y acostumbrarse a algo nuevo. [DLE](https://dle.rae.es/connaturalizar) |
| ES | `conocible` | Se quitan las etiquetas gramaticales y se cambia la explicación larga por «Que se puede conocer». Se reemplaza «cognoscible» por una frase sencilla y se adapta el ejemplo. [DLE](https://dle.rae.es/conocible) |

No se registran exclusiones nuevas en este lote. Las ocho entradas siguen activas.
## Lote 434

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conjurar-3` | Se mantiene la explicación directa del sentido de decir oraciones para expulsar un espíritu; queda separado del sentido de invocarlo. [DLE](https://dle.rae.es/conjurar) |
| ES | `conjurar-4` | Se mantiene la explicación directa del sentido de llamar a un espíritu para que se presente; queda separado del sentido de expulsarlo. [DLE](https://dle.rae.es/conjurar) |
| ES | `conllevador` | Se quita la etiqueta gramatical y se define directamente como algo que implica o produce otra cosa; se alinea el ejemplo. [DLE](https://dle.rae.es/conllevador) |
| ES | `conllevar` | Se quita la etiqueta gramatical y se explican por separado sus sentidos de implicar una consecuencia, soportar algo difícil o aguantar el mal carácter de alguien. [DLE](https://dle.rae.es/conllevar) |
| ES | `conllorar` | Se quita la etiqueta gramatical y se explican en dos frases los sentidos de acompañar a alguien que sufre y compartir la tristeza por una desgracia. [DLE](https://dle.rae.es/conllorar) |
| ES | `conmensurar` | Se quita la etiqueta gramatical y se simplifica la idea de medir dos cosas para ver si guardan la misma proporción. [DLE](https://dle.rae.es/conmensurar) |
| ES | `conminuta` | Se conserva el sentido médico de la fractura y se cambia «fragmentos» por «trozos» para facilitar la lectura; se alinea el sinónimo y el ejemplo. [DLE](https://dle.rae.es/conminuta) |
| ES | `conmiserativo` | Se quita la etiqueta gramatical y se reemplaza «conmiseración» por «compasión o lástima»; se simplifica el ejemplo. [DLE](https://dle.rae.es/conmiserativo) |

No se registran exclusiones nuevas en este lote.

## Lote 433

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conjetural` | Se quita la etiqueta gramatical y se explica directamente que algo se basa en suposiciones sin demostrar; se simplifica el ejemplo. [DLE](https://dle.rae.es/conjetural) |
| ES | `conjeturar` | Se elimina la etiqueta gramatical y se define con palabras sencillas como formar una idea probable a partir de indicios; se ajusta el sinónimo del ejemplo. [DLE](https://dle.rae.es/conjeturar) |
| ES | `conjugable` | Se reemplaza la explicación técnica sobre persona, tiempo y modo por una frase directa sobre cómo cambia un verbo. [DLE](https://dle.rae.es/conjugable) |
| ES | `conjuntar` | Se quita la etiqueta gramatical, se explica la idea de combinar cosas para que queden bien juntas y se conserva con palabras sencillas su sentido antiguo de «juntar». [DLE](https://dle.rae.es/conjuntar) |
| ES | `conjuntival` | Se aclara con una frase breve que significa «de la conjuntiva» y se conserva una explicación sencilla de dónde está esa capa del ojo. [DLE](https://dle.rae.es/conjuntival) |
| ES | `conjuntivitis` | Se divide la explicación en frases breves: qué es la conjuntiva, dónde está y cuáles son causas posibles; se retira «ojo rojo» porque es un síntoma, no un sinónimo exacto. [DLE](https://dle.rae.es/conjuntivitis) |
| ES | `conjurar` | Se mantiene separado el sentido activo de unirse para actuar contra alguien y se corrige la fuente base, que tenía el sentido de hacer un exorcismo. [DLE](https://dle.rae.es/conjurar) |
| ES | `conjurar-2` | Se mantiene la definición directa de evitar o alejar un peligro; se conserva como ficha separada del sentido de conspirar de `conjurar`. [DLE](https://dle.rae.es/conjurar) |

No se registran exclusiones nuevas en este lote.

## Lote 432

| Idioma | ID | Decisión |
|---|---|---|
| ES | `congrua` | Se mantienen su sentido de «adecuada» y el sentido jurídico, pero se expresan con frases breves y se aclara el ejemplo del pago mínimo. [DLE](https://dle.rae.es/congruo) |
| ES | `conguito` | Excluida: la definición activa «cantidad muy pequeña» no coincide con los sentidos regionales documentados por el DLE y el Diccionario de americanismos. No se sustituye por otro significado sin validar la fuente de la ficha. [DLE](https://dle.rae.es/conguito), [Diccionario de americanismos](https://temporalweb.asale.org/damer/conguito) |
| ES | `conhortar` | Se cambia la etiqueta «desusado» por «palabra antigua» y se explican directamente los sentidos de consolar y dar ánimo. [DLE](https://dle.rae.es/conhortar) |
| ES | `conhorte` | Se cambia la etiqueta «desusado» por «palabra antigua» y se define directamente como consuelo o ánimo. [DLE](https://dle.rae.es/conhorte) |
| ES | `conica` | Se elimina la explicación técnica extensa y se explica con palabras más comunes cómo se forma la curva; se conservan sus ejemplos geométricos. [DLE](https://dle.rae.es/c%C3%B3nica) |
| ES | `conicidad` | Se explica como forma de cono o medida de cuánto se estrecha una pieza; se ajustan el sinónimo y el ejemplo al sentido técnico. [DLE](https://dle.rae.es/conicidad) |
| ES | `conico` | Se quita la etiqueta gramatical y se conserva la explicación directa de que tiene forma de cono o guarda relación con él; se retira el sinónimo menos conocido. [DLE](https://dle.rae.es/c%C3%B3nico) |
| ES | `conjeturador` | Se sustituye la etiqueta gramatical y la explicación técnica por «Que hace suposiciones a partir de indicios»; se retira el sinónimo de la misma familia que el lema. [DLE](https://dle.rae.es/conjeturador) |

## Lote 431

| Idioma | ID | Decisión |
|---|---|---|
| ES | `congojar` | Se corrige la fuente base, que definía la palabra con una explicación metalingüística; la capa activa ya usa una explicación directa. [DLE](https://dle.rae.es/congojar) |
| ES | `congojoso` | Se quita la etiqueta gramatical y la definición circular; se explican por separado los sentidos de causar angustia y sentirla. [DLE](https://dle.rae.es/congojoso) |
| ES | `congosto` | Se elimina la etiqueta gramatical y se define directamente como un paso estrecho entre montañas; se mantiene el ejemplo contextual. [DLE](https://dle.rae.es/congosto) |
| ES | `congraciador` | Se sustituye la definición circular por una explicación directa y sencilla de quien intenta ganarse la simpatía de alguien. [DLE](https://dle.rae.es/congraciador) |
| ES | `congraciar` | Se quitan las etiquetas gramaticales y se separan en dos frases los sentidos de despertar simpatía y ganársela; se alinea el sinónimo con el ejemplo. [DLE](https://dle.rae.es/congraciar) |
| ES | `congratular` | Se definen sus sentidos con frases breves y se conserva el uso americano de «felicitar»; se actualizan también las capas de corrección. [DLE](https://dle.rae.es/congratular) |
| ES | `congregar` | Se mantiene la definición directa del runtime y se corrige la fuente base, que explicaba la palabra mediante «congregación». [DLE](https://dle.rae.es/congregar) |
| ES | `congresual` | Se mantiene la definición directa del runtime y se corrige la fuente base, que repetía una descripción gramatical. [DLE](https://dle.rae.es/congresual) |

No se registran exclusiones nuevas en este lote.

## Lote 430

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conglobar` | Se conserva la explicación directa del runtime y se corrige la fuente base, que tenía una definición en forma de glosa y ejemplos metalingüísticos. [DLE](https://dle.rae.es/conglobar) |
| ES | `conglomerado` | Se aclara que este registro se refiere a un grupo de empresas; se alinea la definición con el sinónimo y el ejemplo. [DLE](https://dle.rae.es/conglomerado) |
| ES | `conglomerado-geological-rock` | Se cambia «fragmentos» por «trozos» para facilitar la lectura; se mantienen el sentido geológico, el sinónimo y el ejemplo. [DLE](https://dle.rae.es/conglomerado) |
| ES | `conglomerado-pressed-wood-board` | Se mantiene la definición directa del tablero de madera, con su sinónimo y ejemplo coherentes. [DLE](https://dle.rae.es/conglomerado) |
| ES | `conglomerante` | Se sustituye la explicación química extensa por una frase concreta sobre cómo une materiales; se alinea con el ejemplo de arena y grava. [DLE](https://dle.rae.es/conglomerante) |
| ES | `conglomerar` | Se quita la etiqueta gramatical y se separan en dos frases los sentidos de juntar y unir trozos para formar una masa; se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/conglomerar) |
| ES | `conglutinoso` | Se reemplaza la definición circular por una explicación directa de que algo sirve para pegar; se hace más concreto el ejemplo. [DLE](https://dle.rae.es/conglutinoso) |
| ES | `congoja` | Se retira la etiqueta gramatical y se explican por separado la angustia intensa y los sentidos de cansancio o desmayo; el ejemplo ilustra el primero. [DLE](https://dle.rae.es/congoja) |

No se registran exclusiones nuevas en este lote.

## Lote 429

| Idioma | ID | Decisión |
|---|---|---|
| ES | `congenere` | Se quitan las etiquetas gramaticales y se explica que algo es del mismo tipo o tiene el mismo origen; se simplifican el ejemplo y los sinónimos. [DLE](https://dle.rae.es/cong%C3%A9nere) |
| ES | `congenial` | Se corrige la definición con las acepciones españolas documentadas: algo acorde con el carácter y algo presente desde el nacimiento. Se alinean sinónimo y ejemplo con la primera. [DLE](https://dle.rae.es/congenial) |
| ES | `congenito` | Se quita la etiqueta gramatical y se explica directamente que algo está presente desde el nacimiento; se retiran sinónimos que podían confundirse con «hereditario». [DLE](https://dle.rae.es/cong%C3%A9nito) |
| ES | `congerie` | Se explican con palabras sencillas sus sentidos de montón antiguo y lista de palabras parecidas en un discurso; se retira «sinatroísmo». [DLE](https://dle.rae.es/congerie) |
| ES | `congeries` | Se resume la figura retórica como acumulación de palabras o frases parecidas; se retira el sinónimo técnico. [DLE](https://dle.rae.es/congeries) |
| ES | `congestion` | Se resume en dos frases el sentido de acumulación que dificulta el paso, con ejemplos de tráfico y salud; se eliminan las aclaraciones entre paréntesis. [DLE](https://dle.rae.es/congesti%C3%B3n) |
| ES | `congestionar` | Se quitan las etiquetas gramaticales y se separan en dos frases los sentidos de acumular sangre y dificultar el paso. [DLE](https://dle.rae.es/congestionar) |
| ES | `congio` | Se explica la medida con palabras sencillas y se conserva su equivalencia aproximada de tres litros. [DLE](https://dle.rae.es/congio) |

No se registran exclusiones nuevas en este lote.

## Lote 428

| Idioma | ID | Decisión |
|---|---|---|
| ES | `confrontar` | Se conserva el sentido activo de poner a dos personas frente a frente y se alinea la fuente base con el ejemplo. [DLE](https://dle.rae.es/confrontar) |
| ES | `confucianismo` | Se sustituyen las etiquetas gramaticales y la descripción larga por una explicación directa de la religión y sus enseñanzas. [DLE](https://dle.rae.es/confucianismo) |
| ES | `confucionismo` | Se quita la explicación de variante y se define directamente la religión y las enseñanzas de Confucio. [DLE](https://dle.rae.es/confucionismo) |
| ES | `confundir` | Se mantiene el sentido activo de tomar a alguien o algo por otra persona o cosa; se reemplaza el ejemplo metalingüístico. [DLE](https://dle.rae.es/confundir) |
| ES | `confuso` | Se simplifica el sentido activo: algo difícil de entender; se conserva el ejemplo del informe. [DLE](https://dle.rae.es/confuso) |
| ES | `confutador` | Se quitan las etiquetas gramaticales y los sinónimos técnicos; se explica que rebate una afirmación o argumento. [DLE](https://dle.rae.es/confutador) |
| ES | `congelable` | Se quita la etiqueta gramatical y se cambia el sinónimo difícil por «apto para congelar»; se ajusta el ejemplo. [DLE](https://dle.rae.es/congelable) |
| ES | `congelamiento` | Se explica el daño que el frío causa en la piel y se alinea el ejemplo con «daño por el frío». [DLE](https://dle.rae.es/congelamiento) |

Las listas editoriales ya excluyen los sentidos `confrontar-comparar-datos`, `confundir-mezclar-cosas` y `confuso-desorientado`. Este lote revisa solo las fichas activas `confrontar`, `confundir` y `confuso`, que tienen otros sentidos. No se modifican ni presentan como activas las exclusiones.

No se registran exclusiones nuevas en este lote.

## Lote 427

| Idioma | ID | Decisión |
|---|---|---|
| ES | `confortable` | Se acorta la definición al sentido de comodidad y se corrige «a gusto». El ejemplo del sillón y «cómodo» encajan. [DLE](https://dle.rae.es/confortable) |
| ES | `confortador` | Se quitan las etiquetas gramaticales y se explica directamente que algo o alguien da ánimo o consuelo; se conserva un sinónimo claro. [DLE](https://dle.rae.es/confortador) |
| ES | `confortante` | La definición ya explica directamente que algo da consuelo; se conserva un ejemplo breve con «reconfortante». [DLE](https://dle.rae.es/confortante) |
| ES | `confortar` | Se quitan las etiquetas gramaticales y se resumen los sentidos de dar ánimo, consuelo o fuerza. [DLE](https://dle.rae.es/confortar) |
| ES | `conforte` | Se explica directamente como ayuda o consuelo y se mantiene, con palabras sencillas, que es una palabra antigua. El ejemplo usa «consuelo». [DLE](https://dle.rae.es/conforte) |
| ES | `conforto` | Se explica directamente como ayuda o consuelo y se mantiene que se usa poco. Se cambia el sinónimo y se simplifica el ejemplo. [DLE](https://dle.rae.es/conforto) |
| ES | `confraternidad` | Se separan con claridad los sentidos de relación entre hermanos y amistad cercana; se simplifica el ejemplo y se alinea con «amistad». [DLE](https://dle.rae.es/confraternidad) |
| ES | `confraternizar` | Se sustituye «camaradería» y la explicación formal por «llevarse bien»; se alinea el ejemplo con ese sinónimo. [DLE](https://dle.rae.es/confraternizar) |

No se registran exclusiones nuevas en este lote.

## Lote 426

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conflictividad` | Se sustituye la explicación circular por una frase directa sobre la frecuencia de desacuerdos o enfrentamientos; se ajusta el ejemplo al sinónimo. [DLE](https://dle.rae.es/conflictividad) |
| ES | `conflictivo` | Se quita la etiqueta gramatical y se explican por separado el uso para situaciones y para personas. [DLE](https://dle.rae.es/conflictivo) |
| ES | `conflicto-de-interes` | Se acorta la explicación y se explica que basta con que un interés personal pueda influir, incluso en apariencia; se revisan los sinónimos y el ejemplo. [DLE](https://dle.rae.es/conflicto), [interés](https://dle.rae.es/inter%C3%A9s) |
| ES | `conflictual` | Se quita la etiqueta gramatical y la equivalencia metalingüística; se alinea el ejemplo con «conflictivo». [DLE](https://dle.rae.es/conflictual) |
| ES | `confluente` | La definición, el sinónimo y el ejemplo ya explican con claridad que algo se une con otra cosa. [DLE](https://dle.rae.es/confluente) |
| ES | `confluir` | Se explica directamente la unión de ríos, caminos o personas y la coincidencia de ideas; se conserva un ejemplo concreto. [DLE](https://dle.rae.es/confluir) |
| ES | `conformismo` | La definición ya es directa; se cambia el sinónimo por «aceptación pasiva» y se ajusta el ejemplo para que la sustitución encaje. [DLE](https://dle.rae.es/conformismo) |
| ES | `confortabilidad` | Se sustituye la explicación circular por una frase sencilla sobre comodidad y se alinean el sinónimo y el ejemplo. [DLE](https://dle.rae.es/confortabilidad) |

No se registran exclusiones nuevas en este lote.

## Lote 425

| Idioma | ID | Decisión |
|---|---|---|
| ES | `confirmante` | Se quita la etiqueta gramatical; se conserva el ejemplo de una prueba que confirma una hipótesis. [DLE](https://dle.rae.es/confirmante) |
| ES | `confiscacion` | Se explica la confiscación como una autoridad que quita bienes por orden legal; se conserva «decomiso». [DLE](https://dle.rae.es/confiscaci%C3%B3n) |
| ES | `confiscar` | Se explica quién quita los bienes y dónde van; se aclara con palabras simples que no siempre equivale a una retirada temporal. [DLE](https://dle.rae.es/confiscar) |
| ES | `confit` | Se sustituye «conservada» por «guardada» y se alinea la explicación con el plato de pato. [DLE](https://dle.rae.es/confit) |
| ES | `confite` | Se explica directamente qué dulce es y se conserva que suele usarse en plural. [DLE](https://dle.rae.es/confite) |
| ES | `confitera` | Se separan los sentidos de persona y recipiente; se ajusta el ejemplo y su sinónimo al sentido de persona. [DLE](https://dle.rae.es/confitera) |
| ES | `confiteria` | Se resumen con palabras sencillas los sentidos de tienda y trabajo de preparar dulces. [DLE](https://dle.rae.es/confiter%C3%ADa) |
| ES | `conflagrar` | Se quita la etiqueta gramatical y se simplifican la definición y el ejemplo. [DLE](https://dle.rae.es/conflagrar) |

No se registran exclusiones nuevas en este lote.

## Lote 424

| Idioma | ID | Decisión |
|---|---|---|
| ES | `confiador` | Se explica como quien garantiza una deuda junto con otra persona y se conserva que es una palabra antigua. [DLE](https://dle.rae.es/confiador), [cofiador](https://dle.rae.es/cofiador) |
| ES | `confidencialidad` | Se sustituye la explicación larga y normativa por una frase concreta sobre quién puede ver información privada; se retira un sinónimo demasiado limitado. [DLE](https://dle.rae.es/confidencialidad) |
| ES | `confidente` | Se quitan las etiquetas gramaticales y se resumen los usos de persona de confianza e informante secreto. [DLE](https://dle.rae.es/confidente) |
| ES | `configuracion-privacidad` | La definición ya explica con palabras directas quién puede ver la información; el ejemplo y sus sinónimos encajan. |
| ES | `confin` | Se explican directamente el uso adjetivo y los dos sentidos de límite. [DLE](https://dle.rae.es/conf%C3%ADn) |
| ES | `confinante` | Se deja claro que comparte un límite con otra zona y se alinea el ejemplo con «contiguo». [DLE](https://dle.rae.es/confinante) |
| ES | `confinar` | Se resumen en dos frases los sentidos de obligar a permanecer en un lugar y compartir límite con otro territorio. [DLE](https://dle.rae.es/confinar) |
| ES | `confirmador` | Se quita la etiqueta gramatical y se acorta el ejemplo para mostrar el uso con claridad. [DLE](https://dle.rae.es/confirmador) |

No se registran exclusiones nuevas en este lote.

## Lote 423

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conferir` | Se quitan las etiquetas gramaticales y se resumen los sentidos principales y poco frecuentes en dos frases. [DLE](https://dle.rae.es/conferir) |
| ES | `confesable` | Se explica directamente que algo se puede contar o admitir; se alinea el sinónimo y su ejemplo. [DLE](https://dle.rae.es/confesable) |
| ES | `confesional` | Se cambia la explicación metalingüística por una frase directa sobre su relación con la religión. [DLE](https://dle.rae.es/confesional) |
| ES | `confesionalidad` | Se explica el vínculo oficial de una institución con una religión y se alinea el ejemplo con el sinónimo. [DLE](https://dle.rae.es/confesionalidad) |
| ES | `confesor` | La definición y el ejemplo son breves y explican directamente el uso religioso. [DLE](https://dle.rae.es/confesor) |
| ES | `confiabilidad` | Se reemplaza «cualidad» por una explicación más directa y se conserva «fiabilidad» como sinónimo. [DLE](https://dle.rae.es/confiabilidad) |
| ES | `confiabilidad-function` | Se revisa el sentido de probabilidad y se simplifica la frase del sinónimo para que encaje en el ejemplo. [DLE](https://dle.rae.es/confiabilidad) |
| ES | `confiado` | Se explica directamente que la persona confía demasiado y no actúa con prudencia. [DLE](https://dle.rae.es/confiado) |

No se registran exclusiones nuevas en este lote.

## Lote 422

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conexion-segura-https` | Se explica HTTPS como una conexión que protege los datos enviados a una página web; se mantiene el ejemplo de HTTPS. |
| ES | `conexionarse` | Se quitan las etiquetas gramaticales y se explica el uso poco frecuente con palabras directas. [DLE](https://dle.rae.es/conexionar) |
| ES | `confabulador` | Se explican el sentido actual y el sentido antiguo de contar fábulas; se simplifica el ejemplo. [DLE](https://dle.rae.es/confabulador) |
| ES | `confabularse` | Se resume el acuerdo secreto para hacer algo malo; se mantiene el ejemplo de ocultar pruebas. [DLE](https://dle.rae.es/confabular) |
| ES | `confeccionador` | Se cambia la explicación circular por una descripción breve que cubre hacer o preparar cosas; se simplifica el ejemplo de los uniformes. [DLE](https://dle.rae.es/confeccionador) |
| ES | `confederal` | Se explica el adjetivo con una unión de grupos o estados; se conserva el sinónimo «confederativo» y su ejemplo. [DLE](https://dle.rae.es/confederal), [confederación](https://dle.rae.es/confederaci%C3%B3n) |
| ES | `conferenciante` | Se sustituye «diserta» por «habla» y se conserva el ejemplo de preguntas del público. [DLE](https://dle.rae.es/conferenciante) |
| ES | `conferenciar` | Se quita la etiqueta gramatical y se separan los sentidos de reunirse y hablar en público. [DLE](https://dle.rae.es/conferenciar) |

No se registran exclusiones nuevas en este lote.

## Lote 421

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coneja` | Se explican el animal y el uso insultante sobre una mujer; se deja claro que el segundo sentido es ofensivo. [DLE](https://dle.rae.es/conejo) |
| ES | `conejal` | Se sustituye la referencia circular a «conejar» por una explicación directa del lugar. [DLE](https://dle.rae.es/conejal) |
| ES | `conejar` | Se explica como madriguera o lugar de cría con palabras más comunes. [DLE](https://dle.rae.es/conejar) |
| ES | `conejera` | Se resumen los sentidos de madriguera y recinto donde viven los conejos. [DLE](https://dle.rae.es/conejero) |
| ES | `conejil` | Se explican con frases directas el sentido relativo al conejo y el uso para una sonrisa; se alinea el ejemplo con el primer sentido. [DLE](https://dle.rae.es/conejil) |
| ES | `conejuna` | Se explica directamente como pelo de conejo y se simplifica el ejemplo. [DLE](https://dle.rae.es/conejuno) |
| ES | `conejuno` | Se simplifican sus sentidos de adjetivo y se mantiene la acepción femenina de pelo de conejo. [DLE](https://dle.rae.es/conejuno) |
| ES | `conexion-internet` | Se explica el acceso a internet desde dispositivos conocidos y se aclara qué no se puede hacer sin conexión. [DLE](https://dle.rae.es/conectar) |

No se registran exclusiones nuevas en este lote.

## Lote 420

| Idioma | ID | Decisión |
|---|---|---|
| ES | `condonar` | Se explican por separado la deuda y la pena; se sustituye «remitir» por palabras más comunes y se ajusta el ejemplo. [DLE](https://dle.rae.es/condonar) |
| ES | `condotiero` | Se explica como jefe o soldado que luchaba por dinero; se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/condotiero) |
| ES | `conducente` | Se cambia la referencia abstracta a «un fin» por «ayudar a conseguir un resultado» y se adapta el ejemplo. [DLE](https://dle.rae.es/conducente) |
| ES | `conduchar` | Se conserva el uso regional de Badajoz y sus dos sentidos; se explican con palabras sencillas y se adapta el ejemplo. [DLE](https://dle.rae.es/conduchar) |
| ES | `conducidor` | Se sustituye la explicación gramatical por una definición directa y se indica que es una palabra antigua. [DLE](https://dle.rae.es/conducidor) |
| ES | `conductismo` | Se explica qué estudia esta teoría y qué deja fuera, con frases breves y directas. [DLE](https://dle.rae.es/conductismo) |
| ES | `condurar` | Se conserva el uso regional de Extremadura y se explica con palabras más comunes. [DLE](https://dle.rae.es/condurar) |
| ES | `conectar` | Se amplía la explicación para incluir la comunicación entre cosas y se actualizan sinónimos y ejemplo en la fuente y el rebase. [DLE](https://dle.rae.es/conectar) |

No se registran exclusiones nuevas en este lote.

## Lote 419

| Idioma | ID | Decisión |
|---|---|---|
| ES | `condicionar` | Se resumen con lenguaje directo los sentidos generales y el uso textil; se ajustan sinónimos y ejemplo. [DLE](https://dle.rae.es/condicionar) |
| ES | `condiciones-generales` | Se explica como reglas del contrato y se conserva que dependen del acuerdo y de la ley; se simplifican sinónimos. [BOE, Ley 7/1998](https://www.boe.es/eli/es/l/1998/04/13/7) |
| ES | `condigno` | Se corrige la sobrescritura en inglés de las capas editoriales y se explica como algo merecido; se actualizan el ejemplo y los sinónimos. [DLE](https://dle.rae.es/condigno) |
| ES | `condiscipulo` | Se explica con palabras comunes quién estudia con el mismo maestro; se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/condisc%C3%ADpulo) |
| ES | `condoler` | Se aclara que el uso de esta forma es antiguo y que hoy se usa más «condolerse»; se actualiza el ejemplo. [DLE](https://dle.rae.es/condoler) |
| ES | `condolerse` | Se cambia «sufrimiento ajeno» por «alguien que sufre» y se simplifica el ejemplo. [DLE](https://dle.rae.es/condoler) |
| ES | `condominio` | Se explican sus sentidos de propiedad compartida y edificio residencial; se adapta el ejemplo al segundo sentido. [DLE](https://dle.rae.es/condominio) |
| ES | `condonacion-deuda` | Se sustituye «remisión» y «extingue la obligación» por la explicación directa del perdón total o parcial; se actualiza la capa de ejemplos. [DLE](https://dle.rae.es/condonaci%C3%B3n) |

No se registran exclusiones nuevas en este lote.

## Lote 418

| Idioma | ID | Decisión |
|---|---|---|
| ES | `condenable` | Se explica como algo que merece crítica o castigo y se sustituyen sinónimos difíciles por otros más comunes. [DLE](https://dle.rae.es/condenable) |
| ES | `condenado` | Se simplifica la definición religiosa sin quitar el contexto de creencia ni la idea de castigo eterno; se actualiza el rebase. [DLE](https://dle.rae.es/condenado) |
| ES | `condenador` | Se explica directamente el adjetivo y el uso para nombrar a quien critica; se simplifican el ejemplo y un sinónimo. [DLE](https://dle.rae.es/condenador) |
| ES | `condescender` | Se separan sus dos sentidos con frases cortas; se cambian sinónimos abstractos y se adapta el ejemplo. [DLE](https://dle.rae.es/condescender) |
| ES | `condescendiente` | Se sustituye la definición circular por una explicación directa; se actualiza el rebase. [DLE](https://dle.rae.es/condescendiente) |
| ES | `condesil` | Se explica el sentido con palabras directas y se conserva que es humorística; se quita un sinónimo muy poco conocido. [DLE](https://dle.rae.es/condesil) |
| ES | `condicionado` | Se separan sus dos sentidos principales y se omite la nota gramatical, que no ayuda a entender la palabra. [DLE](https://dle.rae.es/condicionado) |
| ES | `condicional` | Se cambia la definición circular por una explicación directa y se adapta el ejemplo; se actualiza el rebase. [DLE](https://dle.rae.es/condicional) |

No se registran exclusiones nuevas en este lote.

## Lote 417

| Idioma | ID | Decisión |
|---|---|---|
| ES | `concursar` | Se corrige la confusión con el concurso de acreedores: se explica como participar en un concurso; se ajustan sinónimos, ejemplo y capa de correcciones editoriales. [DLE](https://dle.rae.es/concursar) |
| ES | `concurso-de-acreedores` | Se explica como un proceso legal para ordenar las deudas cuando una persona o empresa no puede pagarlas; se simplifican sinónimos y ejemplo en la fuente y el rebase. [DLE](https://dle.rae.es/concurso) [BOE, art. 2](https://www.boe.es/eli/es/rdlg/2020/05/05/1) |
| ES | `condado` | Se conserva el sentido de título nobiliario y se explica con palabras más directas; se actualiza también el rebase. [DLE](https://dle.rae.es/condado) |
| ES | `conde` | Se cambia la escala nobiliaria descrita con palabras complejas por una explicación directa; se actualiza también el rebase. [DLE](https://dle.rae.es/conde) |
| ES | `condecente` | Se explica como «adecuado o apropiado» y se mantiene que es una palabra antigua, dato útil porque apenas se usa. [DLE](https://dle.rae.es/condecente) |
| ES | `condecir` | Se explica como combinar bien una cosa con otra y se conserva que es una palabra poco usada; se simplifica el sinónimo del ejemplo. [DLE](https://dle.rae.es/condecir) |
| ES | `condecorar` | Se sustituye la definición circular por una explicación directa y se simplifica el segundo sentido; se conserva el ejemplo de premiar. [DLE](https://dle.rae.es/condecorar) |
| ES | `condena` | Se explica como el castigo que impone un juez; se reemplaza «veredicto de culpabilidad», que no expresa el mismo sentido, y se ajustan ejemplo y capa de correcciones editoriales. [DLE](https://dle.rae.es/condena) |

No se registran exclusiones nuevas en este lote.

## Lote 416

| Idioma | ID | Decisión |
|---|---|---|
| ES | `concubino` | Se cambia la definición circular por una explicación directa de la pareja que vive sin casarse; se conserva «pareja» como sinónimo. [DLE](https://dle.rae.es/concubino) |
| ES | `concubio` | Se mantiene activa como voz histórica documentada en una fuente de la RAE que cita el NTLLE de 1936; se acortan definición y ejemplo. [BRAE](https://revistas.rae.es/brae/article/view/134/270) |
| ES | `conculcador` | Se sustituye «que conculca» por una explicación directa; se simplifican el sinónimo y el ejemplo. [DLE](https://dle.rae.es/conculcador) |
| ES | `conculcar` | Se explican sus tres sentidos con palabras directas y se conserva que el uso de «someter» es poco frecuente; se actualizan sinónimos y ejemplo. [DLE](https://dle.rae.es/conculcar) |
| ES | `concunado` | Se explican con palabras comunes los dos parentescos; el ejemplo muestra el sentido de hermano del cuñado. [DLE](https://dle.rae.es/concuñado) |
| ES | `concupiscente` | Se sustituye la definición circular por una explicación directa del deseo sexual y los placeres del cuerpo; se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/concupiscente) |
| ES | `concupiscible` | Se aclaran sus sentidos de algo deseable y, en filosofía, de algo que busca placer físico. [DLE](https://dle.rae.es/concupiscible) |
| ES | `concurrir` | Se resumen sus sentidos de reunirse, coincidir, aportar dinero y competir; se corrige el ejemplo para que «participar» encaje. [DLE](https://dle.rae.es/concurrir) |

No se registran exclusiones nuevas en este lote.

## Lote 415

| Idioma | ID | Decisión |
|---|---|---|
| ES | `concitar` | Se explican con palabras directas los sentidos de causar una reacción, reunir y poner a alguien en contra de otra persona. [DLE](https://dle.rae.es/concitar) |
| ES | `conciudadano` | Se acorta la definición y se ajusta el ejemplo para que «vecino» describa la misma situación. [DLE](https://dle.rae.es/conciudadano) |
| ES | `conclave` | Se incorporan los usos generales y religiosos del cónclave y se aclara que también puede nombrar el lugar; se actualiza la capa editorial. [DLE](https://dle.rae.es/c%C3%B3nclave) |
| ES | `concomerse` | Se sustituye la serie de sinónimos por la explicación directa de preocuparse mucho; se empareja el ejemplo. [DLE](https://dle.rae.es/concomer) |
| ES | `concomio` | Se explica como una preocupación que causa inquietud y se expresa el uso informal con palabras sencillas. [DLE](https://dle.rae.es/concomio) |
| ES | `concorde` | Se cambia «de un mismo sentir y parecer» por «pensar lo mismo»; se actualiza la capa de rebase y el ejemplo. [DLE](https://dle.rae.es/concorde) |
| ES | `concretar` | Se explican con sencillez los sentidos de aclarar una idea y fijar detalles; se actualiza la capa de rebase. [DLE](https://dle.rae.es/concretar) |
| ES | `concubinato` | Se explica directamente la relación de pareja sin matrimonio y se conserva un sinónimo claro; se actualiza la corrección editorial. [DLE](https://dle.rae.es/concubinato) |

No se registran exclusiones nuevas en este lote. La exclusión inglesa existente `ayeaye` conserva el encabezado y el motivo de la fuente; su corrección histórica se omite porque la entrada está excluida.

## Lote 414

| Idioma | ID | Decisión |
|---|---|---|
| ES | `conceto` | Se explica directamente como idea o pensamiento y se conserva que es una forma antigua; se adapta el ejemplo para mostrar el uso. [DLE](https://dle.rae.es/conceto) |
| ES | `conchabar` | Se aclaran el acuerdo, su posible fin ilegal y el sentido de unir; se alinean el parche de sinónimos y el ejemplo con el sentido de confabularse. [DLE](https://dle.rae.es/conchabar) |
| ES | `conchero` | Se acortan sus dos sentidos activos y se identifica como argentino el uso de la prenda; se conserva el ejemplo arqueológico con «conchal». [DLE](https://dle.rae.es/conchero), [Wikcionario](https://en.wiktionary.org/wiki/conchero) |
| ES | `concienciar` | Se explican directamente el uso transitivo y el pronominal; se conservan las decisiones previas sobre sinónimos. [DLE](https://dle.rae.es/concienciar) |
| ES | `conciliable` | Se sustituye la definición metalingüística por «que puede encajar» y se alinea el sinónimo con el ejemplo. [DLE](https://dle.rae.es/conciliable) |
| ES | `conciliabulo` | Se explican la reunión secreta y el sentido religioso no autorizado con palabras sencillas; se alinea el ejemplo con «reunión secreta». [DLE](https://dle.rae.es/concili%C3%A1bulo) |
| ES | `conciliador` | Se separan el uso para resolver conflictos y el uso para una persona; se simplifican los sinónimos y se alinea el ejemplo. [DLE](https://dle.rae.es/conciliador) |
| ES | `concionador` | Se explica directamente como una persona que habla en público sobre religión y se conserva que es una palabra antigua. [DLE](https://dle.rae.es/concionador) |

No se registran exclusiones nuevas en este lote.

## Lote 413

| Idioma | ID | Decisión |
|---|---|---|
| ES | `concentrico` | Se explica como compartir el centro con otra figura o cuerpo; se alinea el ejemplo con «con el mismo centro». [DLE](https://dle.rae.es/conc%C3%A9ntrico) |
| ES | `conceptismo` | Se explica como un estilo del Barroco que usa pocas palabras e ideas ingeniosas; se simplifican el sinónimo y el ejemplo. [DLE](https://dle.rae.es/conceptismo) |
| ES | `conceptivo` | Se aclara como la capacidad de tener hijos o crías; se alinea el ejemplo veterinario con «fértil». [DLE](https://dle.rae.es/conceptivo) |
| ES | `conceptualizar` | Se cambia «reducir algo a un concepto o representación mental» por «formar una idea general»; se alinea el ejemplo. [DLE](https://dle.rae.es/conceptualizar) |
| ES | `conceptuar` | Se cambia «formar un concepto o juicio» por «formarse una opinión» y se alinea el ejemplo con «considerar». [DLE](https://dle.rae.es/conceptuar) |
| ES | `conceptuosidad` | Se sustituye la remisión a «conceptuoso» por una explicación directa del uso de ideas ingeniosas y breves al escribir. [DLE](https://dle.rae.es/conceptuosidad) |
| ES | `conceptuoso` | Se aclaran en dos frases sus usos positivo y despectivo; se quitan sinónimos técnicos y se conserva un ejemplo positivo. [DLE](https://dle.rae.es/conceptuoso) |
| ES | `concernir` | Se explica como tener relación con algo, afectarlo o interesar; se expresa con sencillez la restricción de uso y se alinea el ejemplo. [DLE](https://dle.rae.es/concernir) |

No se registran exclusiones nuevas en este lote.

## Lote 412

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comunicacional` | Se cambia «perteneciente o relativo» por «relacionado» y se alinea el ejemplo con «de comunicación». [DLE](https://dle.rae.es/comunicacional) |
| ES | `comunicante` | Se aclara que comunica algo o transmite un mensaje; se alinea el ejemplo con «emisor». [DLE](https://dle.rae.es/comunicante) |
| ES | `comunicativo` | Se separan el uso relativo a la comunicación y el que describe a una persona sociable y fácil de tratar; se alinea el ejemplo. [DLE](https://dle.rae.es/comunicativo) |
| ES | `concanonigo` | Se sustituye «canónigo» por una descripción directa del cargo compartido en una iglesia; se conserva el ejemplo con «canónigo colega». [DLE](https://dle.rae.es/concan%C3%B3nigo) |
| ES | `concatenar` | Se cambia «formando una serie o cadena» por «unir varias cosas para formar una serie»; se alinea el ejemplo con «unir». [DLE](https://dle.rae.es/concatenar) |
| ES | `concausa` | Se explica como una causa que, junto con otras, produce un resultado; se alinea el ejemplo con «otra causa». [DLE](https://dle.rae.es/concausa) |
| ES | `concavidad` | Se explican directamente la forma curva hacia dentro y la parte hundida; se alinea el ejemplo con «cavidad». [DLE](https://dle.rae.es/concavidad) |
| ES | `concavo` | Se explica la forma curvada hacia dentro y el uso como nombre para un hueco; se alinea el ejemplo con la descripción sencilla. [DLE](https://dle.rae.es/c%C3%B3ncavo) |

No se registran exclusiones nuevas en este lote.

## Lote 411

| Idioma | ID | Decisión |
|---|---|---|
| ES | `computable` | Se explica como algo que se puede calcular o contar; se alinea el ejemplo con «calculable». [DLE](https://dle.rae.es/computable) |
| ES | `computar` | Se distinguen con palabras comunes contar o calcular algo y tenerlo en cuenta al calcular. [DLE](https://dle.rae.es/computar) |
| ES | `computarizar` | Se quita «tratamiento informático» y se explica como usar una computadora para procesar datos o realizar tareas; se alinea el override editorial. [DLE](https://dle.rae.es/computarizar) |
| ES | `computo` | Se elimina la etiqueta metalingüística sobre la tilde y se define directamente como cuenta o cálculo; se alinea el ejemplo con «recuento». [DLE](https://dle.rae.es/c%C3%B3mputo) |
| ES | `comulgante` | Se explica directamente como la persona que recibe la comunión; se alinea el ejemplo con esa explicación. [DLE](https://dle.rae.es/comulgante) |
| ES | `comulgar` | Se separan los usos de recibir o dar la comunión y estar de acuerdo con alguien; se alinea el ejemplo con «recibir la comunión». [DLE](https://dle.rae.es/comulgar) |
| ES | `comunalia` | Se sustituye «medianía o condición de lo mediano» por «situación entre dos extremos» y se indica que está en desuso. [DLE](https://dle.rae.es/comunal%C3%ADa), [medianía](https://dle.rae.es/median%C3%ADa) |
| ES | `comunicable` | Se aclaran los dos sentidos activos: algo que se puede compartir y una persona abierta y fácil de tratar; se alinea el ejemplo. [DLE](https://dle.rae.es/comunicable) |

No se registran exclusiones nuevas en este lote.

## Lote 410

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comprendedor` | Se explica como alguien que entiende y acepta a otras personas; se conserva el ejemplo con «comprensivo». [DLE](https://dle.rae.es/comprendedor) |
| ES | `comprensibilidad` | Se cambia «cualidad de aquello que puede comprenderse» por «facilidad con que se entiende algo»; se alinea el ejemplo con «claridad». [DLE](https://dle.rae.es/comprensibilidad) |
| ES | `compresibilidad` | Se explica como la posibilidad de que algo ocupe menos espacio al apretarlo; se alinea el ejemplo con «capacidad de compresión». [DLE](https://dle.rae.es/compresibilidad) |
| ES | `compresible` | Se explica directamente como algo que puede apretarse y ocupar menos espacio; se mantiene la sustitución por «comprimible». [DLE](https://dle.rae.es/compresible) |
| ES | `comprobante` | Se distinguen con palabras comunes los dos usos activos: algo que confirma y el documento que prueba un pago o gestión. [DLE](https://dle.rae.es/comprobante) |
| ES | `comprometedor` | Se explica como algo que puede dejar a alguien en mala situación o causarle problemas; se alinea el ejemplo con «embarazosa». [DLE](https://dle.rae.es/comprometedor) |
| ES | `compungido` | Se aclara que describe a alguien muy triste o arrepentido, incluso por el dolor ajeno; se alinea el ejemplo con «apenado». [DLE](https://dle.rae.es/compungido) |
| ES | `compungir` | Se separan en dos frases breves los usos de causar tristeza o remordimiento y de sentir tristeza por una culpa o dolor ajeno. [DLE](https://dle.rae.es/compungir) |

No se registran exclusiones nuevas en este lote.

## Lote 409

| Idioma | ID | Decisión |
|---|---|---|
| ES | `completud` | Se sustituye la remisión a «completitud» por una explicación directa del estado de algo completo. [DLE](https://dle.rae.es/completud) |
| ES | `complexionado` | Se aclaran con palabras comunes los sentidos de «bien» y «mal complexionado». [DLE](https://dle.rae.es/complexionado), [complexión](https://dle.rae.es/complexi%C3%B3n) |
| ES | `componedor` | Se simplifican los dos sentidos activos. La corrección existente mantiene fuera el uso regional para tratar huesos y «amigable componedor»; no son exclusiones nuevas. [DLE](https://dle.rae.es/componedor) |
| ES | `componenda` | Se aclaran sus sentidos activos: acuerdo deshonesto, antiguo pago por permisos religiosos y arreglo informal para evitar un daño. Se actualizan también la capa que fija el ejemplo y la definición. [DLE](https://dle.rae.es/componenda) |
| ES | `compost` | Se explica como abono hecho de restos orgánicos. La variante «composta» sigue fuera por la corrección editorial existente. La ficha española continúa activa; la exclusión de la entrada inglesa es independiente. [DLE](https://dle.rae.es/compost) |
| ES | `compotera` | Se explica como recipiente con tapa para servir compota o postre; se cambia «frutero» por una frase que encaja con el ejemplo. [DLE](https://dle.rae.es/compotera) |
| ES | `comprante` | Se cambia la remisión «comprador» por «persona que compra» y se indica con palabras sencillas que está en desuso; se alinea el ejemplo. [DLE](https://dle.rae.es/comprante) |
| ES | `comprehender` | Se aclara la variante antigua de «comprender» como entender o incluir algo; se quita la etiqueta metalingüística. [DLE](https://dle.rae.es/comprehender) |

No se registran exclusiones nuevas en este lote.

## Lote 408

| Idioma | ID | Decisión |
|---|---|---|
| ES | `compenetrarse` | Se resumen en dos frases los usos activos entre personas, sustancias y cosas. Se conserva la exclusión editorial existente del uso mexicano «comprender por completo». [DLE](https://dle.rae.es/compenetrarse) |
| ES | `competer` | Se explica como corresponder o ser responsabilidad de alguien; se añade una nota sencilla sobre sus formas de uso. [DLE](https://dle.rae.es/competer) |
| ES | `compincharse` | Se explica como ponerse de acuerdo para hacer algo malo o a escondidas; se sustituye el ejemplo por una situación corriente. [DLE](https://dle.rae.es/compincharse) |
| ES | `complacedero` | Se quita la remisión a «complaciente» y se explica directamente; se indica con palabras sencillas que está en desuso. [DLE](https://dle.rae.es/complacedero) |
| ES | `complacedor` | Se aclara que puede ser una persona o cosa que agrada o complace; se adapta el ejemplo. [DLE](https://dle.rae.es/complacedor) |
| ES | `complementar` | Se distinguen con palabras comunes los usos de añadir algo, servir para completar y completar otra palabra en una oración. [DLE](https://dle.rae.es/complementar) |
| ES | `completez` | Se cambia la remisión a palabras igualmente difíciles por «estado de algo que está completo»; se conserva la sustitución en el ejemplo. [DLE](https://dle.rae.es/completez) |
| ES | `completitud` | Se explica directamente como el estado de algo completo y sin partes faltantes; se conserva el ejemplo con «completez». [DLE](https://dle.rae.es/completitud) |

No se registran exclusiones nuevas en este lote.

## Lote 407

| Idioma | ID | Decisión |
|---|---|---|
| ES | `compatrioto` | Se sustituye la remisión circular por «persona del mismo país» y se indica con palabras sencillas que la voz está en desuso; se adapta el ejemplo. [DLE](https://dle.rae.es/compatrioto) |
| ES | `compeler` | Se explica como obligar a alguien a actuar contra su voluntad; se quita la etiqueta gramatical y se alinea el ejemplo con «obligar». [DLE](https://dle.rae.es/compeler) |
| ES | `compelir` | Se explica directamente el significado y se conserva, con palabras sencillas, que se usa poco; se alinea el ejemplo con «obligar». [DLE](https://dle.rae.es/compelir) |
| ES | `compendiador` | Se explica como quien resume un tema y reúne sus ideas principales; se separa el uso como adjetivo del uso como nombre. [DLE](https://dle.rae.es/compendiador) |
| ES | `compendiar` | Se cambia «reducir a compendio» por «resumir y reunir las ideas principales»; se conserva el ejemplo con «resumir». [DLE](https://dle.rae.es/compendiar) |
| ES | `compendio` | Se define con palabras comunes como resumen breve y se conserva el ejemplo. La corrección editorial mantiene fuera el sentido regional salvadoreño de «complicación»; no es una exclusión nueva. [DLE](https://dle.rae.es/compendio) |
| ES | `compendioso` | Se expresan directamente los sentidos de reunir ideas brevemente y resumir muchas cosas; se simplifican el ejemplo y su sustitución. [DLE](https://dle.rae.es/compendioso) |
| ES | `compendizar` | Se explica como resumir y reunir las ideas principales; se indica con palabras sencillas que la voz está en desuso. [DLE](https://dle.rae.es/compendizar) |

No se registran exclusiones nuevas en este lote.

## Lote 406

| Idioma | ID | Decisión |
|---|---|---|
| ES | `compaginar` | Se explican con palabras comunes ordenar cosas relacionadas y combinar actividades; se elimina la jerga de los sentidos y se alinea el ejemplo. [DLE](https://dle.rae.es/compaginar) |
| ES | `companeria` | Se explica como un antiguo local donde se pagaba por sexo. Solo se conserva el sentido activo del runtime; no se añade el sentido figurado que el DLE también recoge. [DLE](https://dle.rae.es/compa%C3%B1er%C3%ADa) |
| ES | `compano` | Se aclaran los sentidos antiguos de compañero y de «compaña», sin etiquetas gramaticales ni notas de sentido. [DLE](https://dle.rae.es/compa%C3%B1o) |
| ES | `comparsa` | Se agrupan en dos frases los sentidos activos de grupo en una obra o fiesta y de persona sin protagonismo; se simplifican las notas en sinónimos. [DLE](https://dle.rae.es/comparsa) |
| ES | `compartimentar` | Se explica como dividir algo en partes; se aclara con palabras sencillas el sentido náutico de crear zonas que no dejan pasar el agua. [DLE](https://dle.rae.es/compartimentar) |
| ES | `compasado` | Se sustituyen los sinónimos técnicos por «ordenado, moderado y sensato» y se quita la nota metalingüística sobre el participio. [DLE](https://dle.rae.es/compasado) |
| ES | `compaseo` | Se quita la etiqueta de música y se explica directamente como marcar el ritmo de una pieza musical. [DLE](https://dle.rae.es/compaseo) |
| ES | `compatricio` | Se sustituye la remisión circular a «compatriota» por «persona del mismo país». [DLE](https://dle.rae.es/compatricio) |

No se registran exclusiones nuevas en este lote.

## Lote 405

| Idioma | ID | Decisión |
|---|---|---|
| ES | `compacidad` | Se sustituye la explicación circular por la cualidad de estar muy apretado; el sinónimo y el ejemplo describen ese estado con palabras comunes. [DLE](https://dle.rae.es/compacidad) |
| ES | `compactar` | Se quita la etiqueta gramatical y se explica directamente como apretar algo para que ocupe menos espacio. [DLE](https://dle.rae.es/compactar) |
| ES | `compactibilidad` | Se explica como la posibilidad de apretarse hasta ocupar menos espacio; se alinean el sinónimo y el ejemplo. [DLE](https://dle.rae.es/compactibilidad) |
| ES | `compadecer` | Se distinguen con palabras sencillas sentir pena por alguien y encajar con otra cosa; se corrige el ejemplo pronominal. [DLE](https://dle.rae.es/compadecer) |
| ES | `compadrar` | Se quitan las etiquetas gramaticales y la explicación repetida; se conservan el sentido de amistad y el vínculo entre padres y padrinos. [DLE](https://dle.rae.es/compadrar) |
| ES | `compadreo` | Se simplifica la ayuda mutua y se conserva su uso negativo cuando las personas se favorecen injustamente; se alinea el ejemplo. [DLE](https://dle.rae.es/compadreo) |
| ES | `compaginado` | Se elimina la nota metalingüística sobre el participio y se explica directamente la página con textos y columnas ordenados para imprimir. [DLE](https://dle.rae.es/compaginado) |
| ES | `compaginador` | Se quitan las etiquetas gramaticales y se define como la persona que ordena las páginas antes de imprimirlas. [DLE](https://dle.rae.es/compaginador) |

No se registran exclusiones nuevas en este lote.

## Lote 404

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comiqueria` | Se explica como grupo de cómicos y se conserva en palabras sencillas que es informal y se usa poco. [DLE](https://dle.rae.es/comiquer%C3%ADa) |
| ES | `comisariado` | Se explica como el cargo de quien se encarga de un asunto; se aclara el uso en arte y se alinea el ejemplo. [DLE](https://dle.rae.es/comisariado), [comisario](https://dle.rae.es/comisario) |
| ES | `comisariar` | Se quitan las etiquetas gramaticales y se explica como organizar una exposición artística o cultural. [DLE](https://dle.rae.es/comisariar) |
| ES | `comiscar` | Se explica directamente que es comer a menudo pequeñas cantidades de varias cosas; se conserva con palabras sencillas el sentido antiguo de roer o desgastar y se rehace el ejemplo con dos alimentos. [DLE](https://dle.rae.es/comiscar) |
| ES | `comisquear` | Se quitan las etiquetas gramaticales, se simplifica la explicación y se rehace el ejemplo con varios alimentos. [DLE](https://dle.rae.es/comisquear) |
| ES | `comistrajo` | Se sustituye la explicación técnica por una mezcla rara y poco apetecible de alimentos; se corrigen la fuente y sus parches editoriales. [DLE](https://dle.rae.es/comistrajo) |
| ES | `comisura` | Se quitan las etiquetas de sentido y se explican la unión de los labios y la unión dentada de los huesos del cráneo. [DLE](https://dle.rae.es/comisura) |
| ES | `comodante` | Se corrige la capa editorial que mostraba una definición en inglés y se explica quién presta algo gratis y debe recibirlo de vuelta. [DLE](https://dle.rae.es/comodante) |

No se registran exclusiones nuevas en este lote.

## Lote 403

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cometida` | Se corrige la acepción antigua como ataque o embestida y se rehace el ejemplo. [DLE](https://dle.rae.es/cometida), [acometida](https://dle.rae.es/acometida) |
| ES | `comible` | Se explican directamente los sentidos de poder comerse y tener un sabor aceptable; se alinean la fuente y sus dos parches editoriales. [DLE](https://dle.rae.es/comible) |
| ES | `comicidad` | Se quita la etiqueta gramatical y se explica como la cualidad de hacer reír; se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/comicidad), [cómico](https://dle.rae.es/c%C3%B3mico) |
| ES | `comidilla` | Se explican el tema de un chisme y aquello que gusta mucho; se quitan etiquetas y notas de sentido y se rehace el ejemplo. [DLE](https://dle.rae.es/comidilla) |
| ES | `comilon` | Se conserva el sentido activo de persona que come mucho y se quita la acepción femenina de «comilona», que tiene ficha propia; se retira una corrección de sinónimos que ya no hacía falta. [DLE](https://dle.rae.es/comil%C3%B3n) |
| ES | `comilona` | Se hace más directa la explicación de una comida abundante y variada; se alinea el ejemplo con un sinónimo sencillo. [DLE](https://dle.rae.es/comil%C3%B3n) |
| ES | `cominear` | Se sustituye la explicación circular sobre «cominerías» por ocuparse de detalles pequeños sin importancia. [DLE](https://dle.rae.es/cominear) |
| ES | `comineria` | Se quita la etiqueta gramatical y se explica directamente como un detalle sin importancia. [DLE](https://dle.rae.es/cominer%C3%ADa) |

No se registran exclusiones nuevas en este lote.

## Lote 402

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comendaticio` | Se explica como una cualidad de las cartas de recomendación de un obispo; se rehace el ejemplo para que el sinónimo encaje. [DLE](https://dle.rae.es/comendaticio) |
| ES | `comensalia` | Se acorta la definición a compartir casa y comidas; el ejemplo y el sinónimo usan la misma situación. [DLE](https://dle.rae.es/comensal%C3%ADa) |
| ES | `comenzante` | Se conserva la definición breve y se cambia el ejemplo para usar el sinónimo común «inicial». [DLE](https://dle.rae.es/comenzante) |
| ES | `comerciable` | Se explican sus dos sentidos sin etiquetas: algo que puede venderse y, antiguamente, una persona sociable y amable. El ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/comerciable) |
| ES | `comercialismo` | Se quita la etiqueta gramatical y se explica directamente la tendencia a poner el interés comercial por delante de otros valores. [DLE](https://dle.rae.es/comercialismo) |
| ES | `comercializadora` | Se explica como empresa que vende electricidad y gestiona contratos; se distingue de la empresa que mantiene la red. La ficha sigue activa como término del sector. [CNMC](https://www.cnmc.es/facil-para-ti/que-hace-la-cnmc-para-consumidores/comercializacion-y-suministro-electrico), [Consumo](https://www.dsca.gob.es/es/consumo/preguntas-frecuentes/cual-es-diferencia-empresa-comercializadora-distribuidora-electricidad) |
| ES | `comercializar` | Se explican los sentidos de preparar un producto para venderlo y de ponerlo a la venta; se quitan etiquetas y notas metalingüísticas. [DLE](https://dle.rae.es/comercializar) |
| ES | `cometedor` | Se explica quién comete una falta y se conserva con palabras sencillas el sentido antiguo de atacar; se rehacen el ejemplo y su sustitución. [DLE](https://dle.rae.es/cometedor) |

No se registran exclusiones nuevas en este lote.

## Lote 401

| Idioma | ID | Decisión |
|---|---|---|
| ES | `comedia-1555-3` | Se revisa el sentido de un suceso real que hace reír; la definición y el ejemplo ya son claros y naturales. [DLE](https://dle.rae.es/comedia) |
| ES | `comediar` | Se explican sus dos sentidos antiguos sin etiquetas gramaticales y se cambia el ejemplo metalingüístico por uno de reparto. [DLE](https://dle.rae.es/comediar) |
| ES | `comedido` | Se simplifica el sentido activo: actuar con prudencia y moderación. No se añade el uso regional de ser servicial, que no aparece en el runtime activo. [DLE](https://dle.rae.es/comedido) |
| ES | `comedio` | Se explican el centro de un lugar y el tiempo entre dos épocas con palabras sencillas; se quitan las etiquetas de sentido. [DLE](https://dle.rae.es/comedio) |
| ES | `comediografo` | Se sustituye la etiqueta gramatical por «persona que escribe obras de teatro cómicas» y se conserva un ejemplo natural. [DLE](https://dle.rae.es/comediógrafo) |
| ES | `comedir` | Se explica el sentido antiguo de pensar o preparar algo y el uso activo de moderarse. No se añade el uso regional de ofrecerse, ausente del runtime. [DLE](https://dle.rae.es/comedir) |
| ES | `comedirse` | Se elimina la etiqueta gramatical; se conserva el sentido activo de moderarse o contenerse. No se añade el uso regional de ofrecerse, ausente del runtime. [DLE](https://dle.rae.es/comedir) |
| ES | `comedor-escolar` | Se explica directamente como el comedor de una escuela y se adapta el ejemplo. [DLE](https://dle.rae.es/comedor) |

No se registran exclusiones nuevas de entradas en este lote.

## Lote 391

| Idioma | ID | Decisión |
|---|---|---|
| ES | `colerizar` | Se explica como «enfadar» y se conserva con palabras sencillas que se usa poco. El ejemplo muestra ese sentido. [DLE](https://dle.rae.es/colerizar) |
| ES | `colesterina` | Se sustituye la explicación técnica por su relación directa con el colesterol; se rehace el ejemplo. [DLE](https://dle.rae.es/colesterina) |
| ES | `coletazo` | Se explican el golpe de cola y el sentido de última reacción. El ejemplo muestra el primer sentido. [DLE](https://dle.rae.es/coletazo) |
| ES | `coletero` | Se explican con palabras comunes el objeto para el pelo y el antiguo oficio. [DLE](https://dle.rae.es/coletero) |
| ES | `coletilla` | Se distinguen el mechón recogido con cinta y la nota o frase añadida. [DLE](https://dle.rae.es/coletilla) |
| ES | `coleto` | El runtime solo muestra la prenda de cuero; se simplifica esa acepción y el ejemplo. Los sentidos regionales y las expresiones de la fuente base no aparecen como activos. [DLE](https://dle.rae.es/coleto) |
| ES | `colgadura` | Se corrige la capa editorial que sustituía la definición española por una inglesa. La acepción de cubrecama queda solo en la fuente base, no en el runtime activo. [DLE](https://dle.rae.es/colgadura) |
| ES | `colica` | Se explica el dolor pasajero por indigestión con síntomas conocidos y se rehace el ejemplo. [DLE](https://dle.rae.es/c%C3%B3lico) |

No se registran exclusiones nuevas en este lote.

## Lote 390

| Idioma | ID | Decisión |
|---|---|---|
| ES | `colectivizar` | Se explica la acción con palabras comunes y se mantiene el ejemplo sobre el uso compartido del agua. El primer sinónimo concuerda con el ejemplo. [DLE](https://dle.rae.es/colectivizar) |
| ES | `colegiar` | Se explican la inscripción profesional y el sentido de reunirse con personas de la misma profesión. [DLE](https://dle.rae.es/colegiar) |
| ES | `colegiata` | Se explica qué iglesia es y se aclara que no es la principal de un obispo. [DLE](https://dle.rae.es/colegiata) |
| ES | `colegiatura` | Se sustituye «colegial» por una explicación sencilla de la beca o plaza. [DLE](https://dle.rae.es/colegiatura) |
| ES | `colegir` | Se conservan los sentidos de sacar una conclusión y unir cosas; el ejemplo muestra el primero. [DLE](https://dle.rae.es/colegir) |
| ES | `colegislador` | Se cambia la etiqueta gramatical por una explicación directa y se rehace el ejemplo para que contenga la palabra y su sustitución. [DLE](https://dle.rae.es/colegislador) |
| ES | `coleoptero` | Se explica la forma de sus alas y se conserva un ejemplo de un insecto. Se corrigen también dos capas editoriales que insertaban la definición en inglés. [DLE](https://dle.rae.es/cole%C3%B3ptero) |
| ES | `colerico` | Se explican con palabras sencillas el carácter irritable y el sentido relacionado con la enfermedad del cólera. [DLE](https://dle.rae.es/col%C3%A9rico) |

No se registran exclusiones nuevas en este lote.

## Lote 389

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coladizo` | Se explica directamente que algo se cuela por huecos con facilidad; el ejemplo concuerda con el sinónimo. [DLE](https://dle.rae.es/coladizo) |
| ES | `colaudar` | Se sustituye la definición metalingüística por «alabar» y se conserva que es una palabra antigua. [DLE](https://dle.rae.es/colaudar) |
| ES | `colchoneria` | Se explican la tienda o el taller de colchones y la tienda de lana con palabras comunes. [DLE](https://dle.rae.es/colchoner%C3%ADa), [lanería](https://dle.rae.es/laner%C3%ADa) |
| ES | `colear` | Se simplifican los dos sentidos activos. Otras acepciones regionales permanecen en la fuente base, pero no se presentan como activas en el runtime. [DLE](https://dle.rae.es/colear) |
| ES | `coleccionismo` | Se explican la afición de reunir objetos y la forma de ordenar una colección; el ejemplo concuerda con «afición por coleccionar». [DLE](https://dle.rae.es/coleccionismo) |
| ES | `colectar` | Se explica directamente que es reunir o recibir dinero; el ejemplo usa «reunir». [DLE](https://dle.rae.es/colectar) |
| ES | `colecticio` | Se aclara que es una tropa nueva, sin disciplina y formada por personas de distintos lugares. [DLE](https://dle.rae.es/colecticio) |
| ES | `colectividad` | Se explica el grupo y el objetivo que comparten sus integrantes. [DLE](https://dle.rae.es/colectividad) |

No se registran exclusiones nuevas en este lote.

## Lote 388

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cohonestar` | Se explican con palabras comunes sus dos sentidos: presentar como justa una acción injusta y hacer que dos cosas puedan ir juntas. [DLE](https://dle.rae.es/cohonestar) |
| ES | `coincidente` | Se sustituyen «coincidir» y «concordante» por «igual» y se conserva el sentido de ocurrir al mismo tiempo. [DLE](https://dle.rae.es/coincidente) |
| ES | `coinquinar` | Se mantienen los sentidos antiguo y pronominal con palabras comunes; el ejemplo muestra el sentido de manchar. [DLE](https://dle.rae.es/coinquinar) |
| ES | `cointeresado` | Se explica quién comparte un bien, negocio o asunto y se cambia «copartícipe» por «participante» en el ejemplo. [DLE](https://dle.rae.es/cointeresado) |
| ES | `coitar` | Se explica directamente el sentido sexual y se conserva la penetración como parte del significado. Se sustituye el ejemplo metalingüístico por uno de salud. [DLE](https://dle.rae.es/coitar) |
| ES | `cojijo` | Se separan el sentido de bicho y el de preocupación intensa; el ejemplo muestra el primero. [DLE](https://dle.rae.es/cojijo) |
| ES | `cojitranco` | Se explica el paso largo y se conserva con una frase clara que es una palabra despectiva. [DLE](https://dle.rae.es/cojitranco) |
| ES | `cojon` | Se aclara el sentido singular de testículo y se mantiene que la palabra es vulgar. El uso exclamativo plural se documenta en la ficha activa separada `cojones-expletive-sense`. [DLE](https://dle.rae.es/coj%C3%B3n) |
| ES | `cojones-expletive-sense` | Se explica en español el uso vulgar del plural para expresar enfado, sorpresa o énfasis; queda separado del sentido singular. [DLE](https://dle.rae.es/coj%C3%B3n) |

No se registran exclusiones nuevas. No se repiten `cojear` ni `cojinete`, ya revisadas en lotes anteriores.

## Lote 387

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cohesionar` | Se elimina la etiqueta gramatical y se explica directamente que es unir personas o partes. El ejemplo usa «unir». [DLE](https://dle.rae.es/cohesionar) |
| ES | `cohesivo` | Se sustituye «cohesión» por la explicación sencilla de mantener unidas las partes; el ejemplo muestra el uso como material aglutinante. [DLE](https://dle.rae.es/cohesivo) |
| ES | `cohete` | Se simplifica el sentido activo de vehículo impulsado por gases y se conserva el uso espacial. La ficha pirotécnica `cohete-firework` está excluida y no se cuenta como activa en este lote. [DLE](https://dle.rae.es/cohete) |
| ES | `coheteria` | Se explica el taller o tienda con palabras sencillas y se alinea el ejemplo con «taller de cohetes». [DLE](https://dle.rae.es/coheter%C3%ADa) |
| ES | `coheteria-rocket-activity-sense` | Se simplifica la técnica para usar cohetes y se conserva el sentido de grupo lanzado a la vez. El ejemplo concuerda con «lanzamiento de cohetes». [DLE](https://dle.rae.es/coheter%C3%ADa) |
| ES | `cohibir` | Se explican por separado frenar una acción y hacer que alguien sienta vergüenza; se cambia el ejemplo para mostrar el primer sentido. [DLE](https://dle.rae.es/cohibir) |
| ES | `cohonder` | Se conservan los sentidos antiguos con palabras comunes y se marca su antigüedad una sola vez. Se cambia el ejemplo metalingüístico por uno concreto. [DLE](https://dle.rae.es/cohonder) |
| ES | `cohonestador` | Se explican sus dos sentidos con frases breves y se conserva la nota «poco usado». Se alinea el ejemplo con «justificador». [DLE](https://dle.rae.es/cohonestador), [cohonestar](https://dle.rae.es/cohonestar) |

No se registran exclusiones nuevas en este lote.

## Lote 386

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cohabitacion` | Se explica como vida en común de personas o grupos y se conserva con claridad que no exige matrimonio. [DLE](https://dle.rae.es/cohabitaci%C3%B3n) |
| ES | `cohabitar` | Se separa la convivencia personal de la convivencia política en dos frases sencillas. [DLE](https://dle.rae.es/cohabitar) |
| ES | `cohechar-sobornar-funcionario` | Se conserva la definición directa del sentido de sobornar a un funcionario y su ejemplo claro. [DLE](https://dle.rae.es/cohechar) |
| ES | `cohechar` | Se explica directamente el sentido agrícola de preparar la tierra antes de sembrar. [DLE](https://dle.rae.es/cohechar) |
| ES | `cohecho` | Se recupera el sentido agrícola que la corrección editorial había omitido y se conserva el sentido jurídico. [DLE](https://dle.rae.es/cohecho), [cohechar](https://dle.rae.es/cohechar) |
| ES | `coheredar` | Se simplifica la definición del verbo y se conserva el ejemplo de varias personas que heredan una casa. [DLE](https://dle.rae.es/coheredar) |
| ES | `coheredero` | Se elimina la repetición y se cambia el sinónimo y su ejemplo por «heredero». [DLE](https://dle.rae.es/coheredero) |
| ES | `cohermano` | Se conservan sus sentidos antiguos en dos frases breves y se explican con palabras comunes. [DLE](https://dle.rae.es/cohermano) |

No se registran exclusiones nuevas en este lote.

## Revisión de lenguaje fácil · prioridad 408

| Idioma | ID | Decisión |
|---|---|---|
| ES | desaire | Se define como un acto poco cortés. Se retiran rutas más fuertes o bloqueadas. |
| ES | desalar | Se explica como quitar sal a un alimento o al agua; el ejemplo usa bacalao. |
| ES | descafeinar | Se explican el sentido del café y el figurado con frases sencillas. Se corrige una forma mal escrita. |
| ES | descatalogar | Se explica directamente como retirar algo de un catálogo. |
| EN | compass | Se describen por separado el instrumento que muestra dirección y el que dibuja círculos. |
| EN | competent-authority | Se explica quién puede decidir o actuar por ley. |
| EN | confess | Se explican el reconocimiento de una falta y el hecho de compartir algo privado. Se omite admit porque esa entrada ya está excluida. |
| EN | confirm | Se explican la comprobación, los planes y la aprobación con frases breves. |

No se excluyen entradas ni sentidos nuevos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las decisiones de sinónimos.

## Revisión de lenguaje fácil · prioridad 411

| Idioma | ID | Decisión |
|---|---|---|
| ES | deshilachar | Se explican quitar los hilos sueltos y perderlos por el uso. |
| ES | desinformacion | Se simplifican la difusión intencional de datos falsos y la falta de información. |
| ES | deslomar | Se conservan el daño en la espalda, el cansancio y el esfuerzo intenso. |
| ES | desmembrar | Se conservan separar los miembros de un cuerpo y dividir algo en partes. La ruta dividir está bloqueada por el filtro local. |
| EN | cooler | Se explican el recipiente, la bebida fría y la celda de prisión; se conserva la nota de uso informal. |
| EN | cork | Se explican la corteza, el tapón y el verbo cerrar con un tapón. |
| EN | counterbalance | Se explican los usos de equilibrar un efecto y el de algo que produce ese efecto. La ruta offset está bloqueada por el filtro local. |
| EN | counterexample | Se explica como un ejemplo que muestra que una afirmación no siempre es cierta. |

No hay nuevas exclusiones de entradas ni de sentidos. Se actualizaron fuentes canónicas, correcciones editoriales y rutas de sinónimos.

## Revisión de lenguaje fácil · prioridad 410

| Idioma | ID | Decisión |
|---|---|---|
| ES | desencuentro | Se explican el encuentro fallido y la falta de acuerdo con frases directas. Se documenta que desacuerdo ya está excluida. |
| ES | desequilibrar | Se describen los usos de hacer perder y perder el equilibrio; el ejemplo muestra una caída en bicicleta. |
| ES | desgarbado | Se sustituye garbo por gracia y elegancia, con un ejemplo de una persona que camina encorvada. |
| ES | deshidratador | Se explica el aparato para secar alimentos y el uso como adjetivo. Las rutas secador y desecador siguen excluidas. |
| EN | consonant | Se explican el sonido y la letra con palabras sencillas. |
| EN | constellation | Se mantienen el patrón de estrellas y la zona nombrada del cielo. |
| EN | contempt | Se conservan el sentimiento y el uso legal referido a un tribunal. |
| EN | contract-termination | Se explica el fin de un contrato y se conserva la nota sobre derechos y deberes que pueden seguir vigentes. |

No hay exclusiones nuevas de entradas ni de sentidos. Se actualizaron las fuentes canónicas, las correcciones editoriales y las rutas de sinónimos.

## Revisión de lenguaje fácil · prioridad 409

| Idioma | ID | Decisión |
|---|---|---|
| ES | desconcertar | Se resumen los sentidos más habituales con palabras sencillas. Se excluye el uso pronominal abstracto de perder la concordia, documentado con su fuente. |
| ES | descongestionante | Se explica el medicamento para la nariz tapada y el uso como adjetivo. Se evita descongestivo, que ya está excluida. |
| ES | descuartizar | Se explican las dos acciones como cortar un cuerpo o una cosa en partes. |
| ES | desdoblar | Se mantienen los sentidos de extender, dividir y moverse a la zona de otro jugador. |
| EN | confront | Se explican el trato directo con alguien y el manejo de un problema. |
| EN | connote | Se explica la idea o sensación que una palabra hace pensar. |
| EN | conscientious-objection | Se explica la negativa por creencias y que la ley puede aceptarla según el caso. |
| EN | consolidate | Se explican los sentidos de juntar cosas y hacer algo más fuerte. |

No se excluyen entradas completas. Se documenta una exclusión de sentido con el motivo y la fuente. Se actualizaron fuentes base, capas editoriales y decisiones de sinónimos.

## Revisión de lenguaje fácil · prioridad 407

| Idioma | ID | Decisión |
|---|---|---|
| ES | demora | Se define como retraso y tardar más de lo previsto; se reemplaza `dilación` por términos comunes. |
| ES | denegar | Se explica como no conceder algo que se pide. |
| ES | deprimir | Se conservan los sentidos de aplastar, humillar y entristecer con palabras sencillas. |
| ES | dequeismo | Se explica directamente cuándo sobra la preposición `de` antes de `que`. |
| EN | coagulate-2 | Se explican los sentidos de espesar o formar coágulos y de espesarse. |
| EN | cocaine | Se conservan su origen, efecto estimulante, capacidad de adormecer y uso médico, en frases cortas. |
| EN | commander | Se explican la persona al mando y el rango militar. |
| EN | communication | Se explican el acto, el mensaje y el medio de compartir información. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 406

| Idioma | ID | Decisión |
|---|---|---|
| ES | debatirse | Se explican la lucha ante una dificultad y la indecisión entre opciones. |
| ES | decimetro | Se expresa la medida como una décima parte del metro; se conserva el símbolo dm. |
| ES | deflacion | Se define el sentido económico activo en una frase corta. No se añade el sentido geológico inactivo. |
| ES | deificar | Se explican el trato como dios, el elogio excesivo y el uso de teología mística. |
| EN | city-council | Se describe el consejo municipal como el grupo que decide para una ciudad. |
| EN | claustrophobia | Se conserva el miedo a espacios cerrados y el uso para sentirse atrapado. |
| EN | cloning | Se explica como una copia casi exacta y se indica que puede surgir de forma natural o en laboratorio. |
| EN | co-opt | Se explica que los miembros de un grupo eligen a alguien para sumarse. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 405

| Idioma | ID | Decisión |
|---|---|---|
| ES | criminalizar | Se explican directamente la conducta delictiva y el trato como delincuente. |
| ES | cristalino | Se conservan el sentido del cristal, la transparencia y la lente del ojo; se quitan las etiquetas gramaticales. |
| ES | cuadro-electrico | Se explica como una caja con interruptores que controla la luz de la casa. |
| ES | damnificado | Se nombra a la persona o grupo que ha sufrido daños o pérdidas. |
| EN | chronology | Se explican el orden de los hechos y la lista ordenada de fechas. |
| EN | cigarette-case | Se conserva el sentido de estuche portátil y se elimina una nota sobre el término español `cigarrera`. |
| EN | circumstantial | Se explican los detalles de una situación y el sentido de las pruebas indirectas. |
| EN | citation | Se explica el aviso oficial de comparecencia o multa. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 404

| Idioma | ID | Decisión |
|---|---|---|
| ES | cheque-bancario | Se aclara que el banco emite y paga el cheque; se elimina la equivalencia incorrecta con cheque conformado. |
| ES | chupeton | Se explica la marca que deja un beso o una succión fuerte. |
| ES | contencioso | Se nombra directamente el conflicto que se resuelve ante un juez. |
| ES | cordon-policial | Se explica el cordón como cinta o fila de policías que impide el paso. |
| EN | cherub | Se explican el ángel, su representación como niño con alas y el uso informal. |
| EN | chi | Se explican por separado la letra griega y el término de filosofía china. |
| EN | chief | Se explican los sentidos de líder y de principal con palabras comunes. |
| EN | christianity | Se explican la religión y las personas que la siguen. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 403

| Idioma | ID | Decisión |
|---|---|---|
| ES | cerrajeria | Se explican el oficio, la tienda, los herrajes y la antigua calle de cerrajeros. |
| ES | cesteria | Se explica el trabajo de hacer cestas y el lugar donde se hacen o venden. |
| ES | chafar | Se explican el sentido físico y el uso de decepcionar. |
| ES | chatear | Se explica la conversación escrita por internet y se adapta el ejemplo. |
| EN | carabiner | Se explica como un clip metálico que se usa para sujetar cuerdas al escalar. |
| EN | catheterization | Se describe el uso de un tubo fino para drenar, dar medicina o revisar un problema. |
| EN | chaff | Se explican los restos del grano y el sentido de cosas sin importancia. |
| EN | chamber-pot | Se explica como un orinal que se guardaba junto a la cama. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 402

| Idioma | ID | Decisión |
|---|---|---|
| ES | cavilar | Se explica como pensar mucho; la preocupación o desconfianza se conserva como posible matiz. |
| ES | cedula | Se distinguen el papel para escribir y el papel oficial con palabras comunes. |
| ES | celofan | Se describe el material por su aspecto y uso cotidiano. |
| ES | cercenar | Se explican cortar una parte y reducir o quitar otra. |
| EN | airman | Se explica quién sirve en una fuerza aérea y se conserva el uso antiguo. |
| EN | airway | Se explican el paso del aire a los pulmones y la ruta de aviones. |
| EN | akinesia | Se describe la dificultad para empezar a moverse o moverse muy poco. |
| EN | cancellation-policy | Se explica qué indican las reglas y qué pueden decir sobre cargos o devoluciones. |

No se excluyen entradas ni sentidos. «Reducir» y «recortar» no se añadieron a «cercenar»: el filtro editorial los bloquea. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 401

| Idioma | ID | Decisión |
|---|---|---|
| ES | carretada | Se explican la carga de una carreta y el uso de «cantidad muy grande» en algunos países. |
| ES | catador | Se explican los usos de probar vino y revisar colmenas con palabras comunes. |
| ES | categoria-profesional | Se simplifica el nivel del puesto y se conservan tareas, responsabilidad y formación. |
| ES | cateto | Se conserva el sentido geométrico y se nombra el ángulo recto directamente. |
| EN | technocracy | Se explica la influencia de expertos y se aclara que puede haber políticos electos. |
| EN | teleology | Se explica la creencia de que la naturaleza tiene un propósito. |
| EN | tempera | Se nombra la mezcla de pintura y se conserva el sentido de obra pintada. |
| EN | toast-2 | Se explica el breve discurso y se corrige la capa de rebase que lo sobrescribía. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 400

| Idioma | ID | Decisión |
|---|---|---|
| ES | carcomer | Se describen el daño gradual a la madera y el efecto sobre la salud. |
| ES | carencia | Se explica como falta y se conserva la diferencia entre falta y derecho. |
| ES | carraspear | Se explica la tos breve para aclarar la garganta y la irritación. |
| ES | carraspeo | Se describen la tos y el sonido con palabras comunes. |
| EN | surrogate | Se explican el uso como reemplazo y el sentido relacionado con el embarazo. |
| EN | swath | Se explica la franja amplia y el corte de hierba. |
| EN | symphonic | Se explica la relación con una sinfonía o una orquesta y el sonido musical. |
| EN | syphilis | Se explica cómo se transmite y el daño que puede causar sin tratamiento. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 399

| Idioma | ID | Decisión |
|---|---|---|
| ES | camarilla | Se explica directamente que es un grupo que influye en las decisiones de una autoridad. |
| ES | cancerigeno | Se conserva que puede causar cáncer y se explica el efecto del tiempo de contacto. |
| ES | capacitar | Se cambia la etiqueta gramatical por una explicación directa de enseñar una tarea. |
| ES | carcinoma | Se explica el tipo de cáncer con las células donde empieza. |
| EN | speculation | Se acortan los sentidos de conjetura y de compra con riesgo para obtener ganancias. |
| EN | spindle | Se describen por separado la pieza mecánica y la varilla para hilar. |
| EN | spokesman | Se explica el sentido masculino y el uso de la palabra para cualquier portavoz. |
| EN | storm | Se resumen el mal tiempo, la reacción fuerte y los usos de ataque o entrada brusca. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 398

| Idioma | ID | Decisión |
|---|---|---|
| ES | caducar | Se explica que algo deja de valer al llegar la fecha límite o cumplirse otra condición; la ley determina los efectos en derechos y trámites. |
| ES | califal | Se elimina «perteneciente o relativo» y se nombra directamente a los califas y su época. |
| ES | calizo | Se explica que contiene cal y se dan ejemplos de dónde se encuentra. |
| ES | camara-frontal | Se conserva el uso del móvil y se acorta la explicación de la cámara. |
| EN | slow-motion | Se explica el efecto de vídeo y se conserva el sentido de movimiento lento. |
| EN | soak | Se explican por separado mojar algo y dejarlo en líquido. |
| EN | soap | Se explican el producto de limpieza y el uso como verbo. |
| EN | speculate | Se conservan el sentido de formar una idea con pocos datos y el financiero. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 397

| Idioma | ID | Decisión |
|---|---|---|
| ES | boyante | Se conserva el sentido de flotar y el figurado de prosperar con frases breves. |
| ES | caballon | Se explican el montículo entre surcos, el que dirige el riego y el de una tumba. |
| ES | cabare | Se conserva que es un local nocturno con bebida, baile y espectáculos. |
| ES | cabestro | Se explican por separado el animal, la cuerda, la cadena ornamental y el insulto coloquial en España. |
| EN | sensitive | Se explican con palabras comunes los sentidos físicos, emocionales, de reacción y de privacidad. |
| EN | significant | Se separan el sentido general y el estadístico con frases sencillas. |
| EN | silver | Se explican el metal, los objetos hechos de él y su color. |
| EN | singsong | Se aclaran la voz con subidas y bajadas, el canto y el uso adjetival. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 396

| Idioma | ID | Decisión |
|---|---|---|
| ES | blister | Se explica directamente el envase y sus huecos. Se cambian rutas técnicas por frases sencillas. |
| ES | boca-de-incendio | Se define el armario por la manguera que contiene y para qué sirve. |
| ES | bollera | Se mantiene que es un insulto vulgar y se explica que algunas mujeres lo reapropian. El ejemplo muestra su uso ofensivo. |
| ES | boton-sos-del-movil | Se explica directamente que permite pedir ayuda durante una emergencia. |
| EN | segregate | Se separan el sentido general de mantener aparte y el sentido de separar y tratar injustamente a un grupo. |
| EN | self-regulatory | Se explica que una organización hace cumplir sus propias reglas y que un sistema puede controlarse solo. |
| EN | senate | Se conservan el sentido político y el de órgano que gobierna o aconseja. |
| EN | sensation | Se simplifican los sentidos de sensación física y de persona o hecho que atrae mucha atención. |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 395

| Idioma | ID | Decisión |
|---|---|---|
| ES | bienes-gananciales | Se explica quién comparte el dinero y las cosas y se conserva que suelen adquirirse durante el matrimonio. [Código Civil](https://www.boe.es/eli/es/rd/1889/07/24/%281%29/con/20250103) |
| ES | bisagra | Se explica directamente qué une la pieza y para qué sirve. Se cambian dos sinónimos poco conocidos por rutas descriptivas. [DLE](https://dle.rae.es/bisagra) |
| ES | bisemanal | Se explican sus dos sentidos, sin la nota metalingüística. El ejemplo aclara el sentido de dos veces por semana. [DLE](https://dle.rae.es/bisemanal) |
| ES | blasonar | Se separan describir un escudo y presumir de algo. Se cambia «jactarse» por «presumir». [DLE](https://dle.rae.es/blasonar) |
| EN | run-into | Se explican entrar o chocar al correr, encontrarse con alguien y tener un problema. «Hit something» queda bloqueado por el filtro global; se usa «bump into». [Cambridge](https://dictionary.cambridge.org/dictionary/english/run-into) |
| EN | rupture | Se describe una rotura repentina en el cuerpo o en otra cosa. [Cambridge](https://dictionary.cambridge.org/dictionary/english/rupture) |
| EN | sacrifice | Se explica dejar algo importante por una persona o meta y el sentido de ofrenda religiosa. [Cambridge](https://dictionary.cambridge.org/us/dictionary/learner-english/sacrifice) |
| EN | seam | Se explican la costura y la capa de carbón o minerales en la roca. Se retiran dos rutas ambiguas o técnicas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/seam) |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 394

| Idioma | ID | Decisión |
|---|---|---|
| ES | barman | Se explica quién sirve o prepara bebidas. Se cambia la ruta larga por expresiones cortas. [DLE](https://dle.rae.es/barman) |
| ES | barriada | Se aclara que suele estar en las afueras y se habla de las casas, sin etiquetar a quienes viven allí. [DLE](https://dle.rae.es/barriada) |
| ES | bauxita | Se identifica como una roca con aluminio y se explica su uso para fabricar ese metal. [DLE](https://dle.rae.es/bauxita); [USGS](https://www.usgs.gov/centers/national-minerals-information-center/bauxite-and-alumina-statistics-and-information) |
| ES | bibliografia | Se separan la lista de fuentes sobre un tema y las fuentes usadas en un trabajo. [DLE](https://dle.rae.es/bibliograf%C3%ADa) |
| EN | rightful-beneficiary | Se explica directamente quién tiene derecho a recibir algo y de dónde viene ese derecho. [Cornell Law](https://www.law.cornell.edu/wex/beneficiary) |
| EN | roll-up | Se conservan el sentido de doblar algo sobre sí mismo y el de llegar a un lugar. Se añade «show up». [Cambridge](https://dictionary.cambridge.org/dictionary/english/roll-up) |
| EN | roof | Se explican la cubierta de edificios o vehículos y la parte alta del interior de la boca. Se retira la nota entre paréntesis. [Cambridge](https://dictionary.cambridge.org/us/dictionary/learner-english/roof) |
| EN | root | Se explican la raíz de una planta y los sentidos de origen, arraigo, escarbar, arrancar plantas y resolver ecuaciones. Se retira «rootage». [Cambridge](https://dictionary.cambridge.org/dictionary/english/root); [Merriam-Webster](https://www.merriam-webster.com/dictionary/root) |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 393

| Idioma | ID | Decisión |
|---|---|---|
| ES | bagazo | Se define como la fibra que queda al sacar el jugo de una planta. Se retira «orujo» con una nota poco clara. [DLE](https://dle.rae.es/bagazo) |
| ES | balbucear | Se cambia «tarda», «vacilante» y «trastrocando» por palabras corrientes. Se explica el uso al hablar y al leer. [DLE](https://dle.rae.es/balbucear) |
| ES | baldear | Se explica lavar echando agua y se conserva el uso para la cubierta de un barco. El ejemplo usa un patio. [DLE](https://dle.rae.es/baldear) |
| ES | bandolera | Se conservan el sentido de correa y el de mujer que roba en caminos. Se simplifica «salteadora». [DLE](https://dle.rae.es/bandolera); [bandolero y bandolera](https://dle.rae.es/bandolero) |
| EN | rest-area | Se explica dónde se detienen los conductores y qué servicios puede haber. Se cambia el término británico menos conocido. [Cambridge](https://dictionary.cambridge.org/dictionary/english/rest-area) |
| EN | revenge | Se explican el deseo de devolver un daño y la acción de hacerlo. Se cambian rutas formales por frases corrientes. [Cambridge](https://dictionary.cambridge.org/dictionary/english/revenge) |
| EN | rheumatism | Se conserva que es un nombre antiguo y amplio para dolores de articulaciones o músculos, no una enfermedad única. [Cambridge](https://dictionary.cambridge.org/dictionary/english/rheumatism); [Medical Dictionary](https://www.rlmc.edu.pk/themes/images/gallery/library/books/Medical%20Education/Medical%20Dictionary.pdf) |
| EN | rhinitis | Se explica la hinchazón dentro de la nariz, con alergia o sin ella, y se nombran síntomas comunes. [Cambridge](https://dictionary.cambridge.org/dictionary/english/rhinitis) |

No se excluyen entradas ni sentidos. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 392

| Idioma | ID | Decisión |
|---|---|---|
| ES | autolesion | Se explica el daño físico que la persona se causa a propósito y se conserva la aclaración de que no siempre implica querer morir. El ejemplo ofrece apoyo sin juzgar. [DLE](https://dle.rae.es/autolesi%C3%B3n); [MedlinePlus](https://medlineplus.gov/spanish/selfharm.html) |
| ES | automatismo | Se explican el acto que se hace sin pensar y el mecanismo que funciona por sí solo. Se simplifica el ejemplo. [DLE](https://dle.rae.es/automatismo) |
| ES | aval-de-alquiler | Se explica cuándo se usa la garantía: si el inquilino no paga. Se retira una frase larga. [DLE](https://dle.rae.es/aval); [Banco de España](https://clientebancario.bde.es/pcb/es/blog/aval-bancario-para-alquilar-una-vivienda.html) |
| ES | azucarado | Se describe el sabor dulce o que el alimento lleva azúcar. «Dulce» no se activa porque el filtro global la rechaza; se usa «con azúcar». [DLE](https://dle.rae.es/azucarado) |
| EN | reprieve | Se conservan el retraso de un castigo y el descanso breve de una situación difícil. Se sustituyen rutas menos conocidas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/reprieve) |
| EN | rescue | Se explican la acción de salvar y el resultado de llevar a alguien a un lugar seguro. [Cambridge](https://dictionary.cambridge.org/dictionary/english/rescue) |
| EN | resource | Se describe como una persona, cosa o suministro útil. Se retiran expresiones largas y abstractas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/resource) |
| EN | responsible | Se conservan los sentidos de tener una tarea, causar algo y ser sensato y fiable. [Cambridge](https://dictionary.cambridge.org/dictionary/english/responsible) |

No se excluyen entradas ni sentidos. Una ruta («dulce») no se activa porque aparece en la lista global de palabras rechazadas. La evidencia queda registrada en el audit del lote. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 391

| Idioma | ID | Decisión |
|---|---|---|
| ES | atropar | Se conservan las dos acepciones: juntar personas sin orden y reunir la cosecha o el heno. El ejemplo usa la acepción de juntar personas. [DLE](https://dle.rae.es/atropar) |
| ES | auspicio | Se explican con palabras conocidas la ayuda o protección y la señal que anuncia cómo irá algo. El ejemplo muestra el apoyo de una universidad. [DLE](https://dle.rae.es/auspicio) |
| ES | autocomplaciente | Se explica directamente que una persona está muy satisfecha consigo misma y se critica poco. Se elimina una ruta no habitual. [DLE](https://dle.rae.es/autocomplaciente) |
| ES | autogol | Se conserva el sentido deportivo y se limita al fútbol, como indica la fuente. [DLE](https://dle.rae.es/autogol) |
| EN | pile | Se explican la pila de cosas, la cantidad grande y la acción de poner cosas unas sobre otras. Se quitan notas entre paréntesis de las rutas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/pile) |
| EN | pilgrimage | Se conserva el viaje religioso y el viaje especial a otro lugar. Se retiran rutas repetidas o menos claras. [Cambridge](https://dictionary.cambridge.org/dictionary/english/pilgrimage) |
| EN | planning | Se explica decidir qué hacer y preparar una actividad. Se retiran rutas ambiguas o poco precisas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/planning) |
| EN | pluck | Se conservan la acción de tirar para sacar algo y el sentido de valentía. [Cambridge](https://dictionary.cambridge.org/dictionary/english/pluck) |

No se excluyen entradas ni sentidos. Tres rutas («protección», «heap» y «preparation») no se activan porque aparecen en las listas globales de palabras rechazadas. La evidencia queda registrada en el audit del lote. Se actualizaron las fuentes base, las capas editoriales coincidentes y las correcciones y altas de sinónimos.

## Revisión de lenguaje fácil · prioridad 390

| Idioma | ID | Decisión |
|---|---|---|
| ES | asignacion-economica | Se explica directamente el dinero que recibe una persona o grupo y se conservan los usos como sueldo, ayuda o cantidad para un fin. Se retiran expresiones más formales. [DLE](https://dle.rae.es/asignaci%C3%B3n) |
| ES | asolar | Se distinguen destruir o causar daños y secar plantas o estropear frutos por calor o sequía. Se corrige la ruta «dañar por el sol», que limitaba demasiado el sentido. [DLE](https://dle.rae.es/asolar) |
| ES | asumible | Se cambia la explicación circular por poder pagar o aceptar algo sin mucha dificultad. Se conserva el ejemplo del coste comunitario. [DLE](https://dle.rae.es/asumible); [FundéuRAE](https://www.fundeu.es/consulta/asumible-234/) |
| ES | atascar | Se conservan los sentidos de bloquear un conducto, impedir que algo avance y quedarse sin poder seguir. Se quitan términos menos comunes y la ruta circular. «Bloquear» no se activa porque el filtro global la rechaza. [DLE](https://dle.rae.es/atascar) |
| EN | paste | Se explica la mezcla adhesiva o de comida y la acción de pegar una cosa a otra. Se quitan una etiqueta técnica y rutas poco precisas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/paste) |
| EN | patch | Se explica la pieza que cubre o repara algo y se conservan los usos de área, etapa difícil y actualización informática con frases simples. [Cambridge](https://dictionary.cambridge.org/dictionary/english/patch) |
| EN | perfume | Se explican directamente el olor agradable, el líquido perfumado y la acción de dar buen olor. [Cambridge](https://dictionary.cambridge.org/dictionary/english/perfume) |
| EN | piece | Se explica la parte de un todo y se conserva el uso para un objeto o una obra. Se cambian rutas formales o menos conocidas por palabras corrientes. «Item» no se activa porque el filtro global la rechaza; «single thing» queda como ruta sencilla. [Cambridge](https://dictionary.cambridge.org/dictionary/english/piece) |

No se excluyen entradas ni sentidos. Capas fuente revisadas: `data.en.2.js`, `data.en.306.js`, `data.en.314.js`, `data.en.369.js`, `data.es.2.js`, `data.es.2b.js`. Se actualizaron también las correcciones y altas de sinónimos.


## Revisión de lenguaje fácil · prioridad 389

| Idioma | ID | Decisión |
|---|---|---|
| ES | arcaico | Se mantienen el sentido de muy antiguo o pasado de moda y el uso geológico. Se quita «vetusto» por ser menos conocido y la ruta circular sobre el eón. [DLE](https://dle.rae.es/arcaico) |
| ES | arnes-de-seguridad | Se cambia «cintas fuertes» por «correas» y se explica directamente que el arnés protege de caídas. Se retira «cinturón para trabajar en altura», que no siempre significa lo mismo. [DLE](https://dle.rae.es/arn%C3%A9s) |
| ES | arreciar | Se separan con frases cortas dar fuerza, aumentar de intensidad y ponerse rígido por el frío. Se retiran verbos menos claros o redundantes. [DLE](https://dle.rae.es/arreciar), [DLE](https://dle.rae.es/arrecir) |
| ES | asalariado | Se acorta la explicación y se mantiene que el pago no tiene que ser fijo ni mensual. Se reemplazan rutas formales por frases directas. [DLE](https://dle.rae.es/asalariado) |
| EN | oath | Se explica la promesa de decir la verdad o cumplir un deber. Se conserva el sentido de las palabras que forman la promesa y se quitan frases más formales. [Cambridge](https://dictionary.cambridge.org/dictionary/english/oath) |
| EN | occupational-health-insurer | Se explica en palabras sencillas quién cubre los costos y se conserva la nota de que las reglas dependen del lugar y del empleador. [Virginia Workers’ Compensation Commission](https://workcomp.virginia.gov/documents/vwc-glossary-terms) |
| EN | oppose | Se explican directamente no estar de acuerdo, actuar contra algo y poner una cosa frente a otra. [Cambridge](https://dictionary.cambridge.org/dictionary/english/oppose) |
| EN | overlook | Se explican en frases separadas no notar algo, perdonar un fallo, dar una vista de un lugar y el nombre del sitio desde donde se ve. «Forgive» y «neglect» están bloqueadas por el filtro global; «ignore a fault» queda como ruta sencilla. [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/overlook) |

No se excluyen entradas ni sentidos. Se actualizan `data.es.2b.js`, `data.en.2.js` y las capas de corrección para que no restauren las definiciones, sinónimos o ejemplos anteriores.


## Revisión de lenguaje fácil · prioridad 388

| Idioma | ID | Decisión |
|---|---|---|
| ES | apisonar | Se cambia la explicación del pisón por una frase directa y se retira «prensar», que no explica bien alisar el terreno. [DLE](https://dle.rae.es/apisonar) |
| ES | apostata | Se explica quién abandona una religión o doctrina. Se quita «hereje», que no significa necesariamente dejar una religión. [DLE](https://dle.rae.es/ap%C3%B3stata), [DLE](https://dle.rae.es/apostatar) |
| ES | apoteosico | Se explica primero el sentido de algo muy impresionante y después el de un gran homenaje o celebración. Se quitan «glorioso» y «triunfal» por ser menos exactos. [DLE](https://dle.rae.es/apote%C3%B3sico), [DLE](https://dle.rae.es/apoteosis) |
| ES | apresar | Se explican por separado detener a una persona, tomar algo por la fuerza y sujetar. También se modifica la corrección del rebase para que no recupere la definición anterior. [DLE](https://dle.rae.es/apresar) |
| EN | metropolis | Se aclaran la ciudad grande e importante y el sentido histórico de la ciudad que fundaba una colonia. Se retiran «capital», «mother city» y «metropole» por ser inexactas o menos claras. [Cambridge](https://dictionary.cambridge.org/us/dictionary/learner-english/metropolis) |
| EN | motion | Se explican el movimiento o gesto y la propuesta que se debate y vota. «Movement» y «proposal» están bloqueadas por el filtro global; «formal suggestion» queda como ruta sencilla y el ejemplo usa «gesture». [Cambridge](https://dictionary.cambridge.org/dictionary/english/motion) |
| EN | multi-user | Se acorta la definición a quiénes pueden usar el sistema y cuándo. Se evitan frases que podrían sugerir una cuenta compartida. [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/multiuser) |
| EN | nation | Se expresa de forma directa el grupo de personas unidas por su historia, cultura o idioma, y el sentido de país. Se retiran rutas amplias o menos claras. [Cambridge](https://dictionary.cambridge.org/dictionary/english/nation) |

No se excluyen entradas ni sentidos. Se actualizan `data.es.2b.js`, `data.en.2.js` y el rebase editorial para que no restauren definiciones, sinónimos o ejemplos anteriores.


## Revisión de lenguaje fácil · prioridad 387

| Idioma | ID | Decisión |
|---|---|---|
| ES | antigas | Se cambia la frase sobre dónde se aplica por una explicación directa de lo que protege. Se añade una ruta fácil de entender. [DLE](https://dle.rae.es/antig%C3%A1s) |
| ES | antologizar | Se explican por separado reunir obras y añadir una obra a una colección. Se evita definir la palabra con «antología». [DLE](https://dle.rae.es/antologizar) |
| ES | anudar | Se acorta la explicación del nudo y se expresan directamente los usos de continuar algo y dejar de crecer. El ejemplo se centra en atar una cuerda. «Amarrar» y «reanudar» no se añaden porque el filtro global ya bloquea esas rutas; se conservan «atar», «enlazar» y «unir». [DLE](https://dle.rae.es/anudar) |
| ES | apabullar | Se separan la confusión o el miedo de la sorpresa o admiración. Se quita «aturdir» por ser menos común. «Confundir» describe parte del sentido, pero el filtro global de palabras rechazadas impide usarlo como ruta; se conserva «intimidar». [DLE](https://dle.rae.es/apabullar) |
| EN | inflation | Se explican la subida general de precios y el sentido de llenar algo de aire o gas. Se sustituyen rutas amplias por frases directas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/inflation) |
| EN | ingredient | Se explica el sentido de comida y el de parte importante. Se sustituyen rutas técnicas o demasiado amplias por frases más sencillas. [Cambridge](https://dictionary.cambridge.org/dictionary/english/ingredient) |
| EN | initial | Se reúnen con frases breves el sentido de «primero», la primera letra de un nombre y la acción de firmar con esas letras. «Opening» está bloqueada por el filtro global, así que se conserva «first». [Cambridge](https://dictionary.cambridge.org/dictionary/english/initial) |
| EN | initiate | Se explican directamente iniciar, enseñar los primeros pasos y admitir a alguien en un grupo. Se retira «induct» por ser menos común. «Admit» está bloqueada por el filtro global; «let someone into a group» conserva el sentido. [Cambridge](https://dictionary.cambridge.org/dictionary/english/initiate) |

No se excluyen entradas ni sentidos. Las capas `data.es.2b.js` y `data.es.example-rewrite-v5223.js` se actualizan para que no restauren definiciones o ejemplos anteriores.


## Revisión de lenguaje fácil · prioridad 386

| Idioma | ID | Decisión |
|---|---|---|
| ES | amplificar | Se explican directamente el aumento de fuerza, volumen, tamaño o alcance y el uso de una señal. Se quitan «potenciar» e «intensificar» como rutas menos claras o más limitadas. [DLE](https://dle.rae.es/amplificar) |
| ES | analisis-de-sangre | Se cambia «estudia» por «analiza» y se separa qué prueba es de para qué sirve. Se añade la ruta breve «prueba de sangre». [MedlinePlus](https://medlineplus.gov/spanish/bloodcounttests.html) |
| ES | antecesor | Se explica como algo o alguien que va antes en el tiempo, el espacio o una serie. Se conserva el uso para cargos. [DLE](https://dle.rae.es/antecesor) |
| ES | antidroga | Se sustituye la explicación larga por la acción que describe la palabra. La definición incluye consumo y tráfico. [DLE](https://dle.rae.es/antidroga) |
| EN | draw | Se resumen los sentidos activos de verbo y sustantivo con palabras sencillas. Se reemplaza «selection by lot» por «random choice» y se mantiene el ejemplo del empate. [Cambridge](https://dictionary.cambridge.org/dictionary/english/draw) |
| EN | furniture | Se quita la nota gramatical y se muestran objetos comunes. Se sustituye «household furnishings» por ejemplos más concretos. [Cambridge](https://dictionary.cambridge.org/dictionary/english/furniture) |
| EN | genetic | Se explican por separado la relación con los genes y el sentido de origen o desarrollo. Se retiran rutas que significan solo herencia o presencia en una familia. [Cambridge](https://dictionary.cambridge.org/dictionary/english/genetic) |
| EN | inflate | Se explican con frases cortas los sentidos de llenar con aire, aumentar, exagerar y aumentar el orgullo de alguien. [Cambridge](https://dictionary.cambridge.org/dictionary/english/inflate) |

No se excluyen entradas ni sentidos; solo se ajustan rutas de búsqueda y ejemplos.


## Revisión de lenguaje fácil · prioridad 385

| Idioma | ID | Decisión |
|---|---|---|
| ES | alquilable | Se explica que algo puede alquilarse y que eso no significa que esté libre ahora ni que dé beneficios. [DLE](https://dle.rae.es/alquilable) |
| ES | altorrelieve | Se explica directamente la forma de las figuras y se conserva la medida de más de la mitad del volumen. Se quita «relieve escultórico» porque es más amplio. [DLE](https://dle.rae.es/altorrelieve) |
| ES | altruista | Se cambia la frase abstracta por una descripción directa de ayudar sin buscar un beneficio propio. [DLE](https://dle.rae.es/altruista) |
| ES | amonestacion | Se acorta la definición y se conserva que no siempre lleva a un castigo mayor. El aviso religioso del DLE no forma parte de esta ficha activa y no se añade como sentido. [DLE](https://dle.rae.es/amonestaci%C3%B3n) |
| EN | confine | Se explican el uso actual de limitar o mantener en un lugar y el uso antiguo de compartir frontera. Se retiran «bound» y «trammel» como rutas poco claras o raras. La ruta «limit» está bloqueada por la lista general de palabras rechazadas; se mantienen «restrict» y «enclose». [Cambridge](https://dictionary.cambridge.org/dictionary/english/confine), [Merriam-Webster](https://www.merriam-webster.com/dictionary/confine) |
| EN | conquer | Se separan la conquista por la fuerza y el uso de superar un miedo o problema. Se cambia el ejemplo para mostrar un solo sentido. [Cambridge](https://dictionary.cambridge.org/us/dictionary/english/conquer) |
| EN | consumerism | Se explican por separado la protección de quienes compran y el exceso de atención a comprar. Se quitan etiquetas entre paréntesis. [Cambridge](https://dictionary.cambridge.org/dictionary/english/consumerism) |
| EN | court | Se explica el grupo de jueces y el lugar donde se hacen los juicios. Se acorta el ejemplo. [Cambridge](https://dictionary.cambridge.org/dictionary/english/court) |

No se excluyen entradas ni sentidos. Se conservan las exclusiones previas de rutas para `confine`, `conquer` y `court`; no se añaden sentidos del DLE que no están en las fichas activas.


## Lote 385

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cogollo` | Se acortan los sentidos de verdura, brote y parte principal; el ejemplo muestra el primero. [DLE](https://dle.rae.es/cogollo) |
| ES | `cogolmar` | Se explica directamente como llenar un recipiente hasta que rebose y se indica que es una palabra antigua. [DLE](https://dle.rae.es/cogolmar) |
| ES | `cogombrillo` | Se explica la planta y el fruto amargo en vez de remitir a otra palabra difícil. [DLE](https://dle.rae.es/cogombrillo), [cohombrillo](https://dle.rae.es/cohombrillo) |
| ES | `cogorza` | Se conserva el sentido de «borrachera» y se expresa el uso informal con palabras sencillas. [DLE](https://dle.rae.es/cogorza) |
| ES | `cogotazo` | Se mantiene el golpe con la mano abierta y se simplifica la definición. [DLE](https://dle.rae.es/cogotazo) |
| ES | `cogotera` | Se conserva el sentido de dolor de cuello documentado en La Gomera y se marca como canario; se distingue del sentido de prenda que recoge el DLE. [Academia Canaria de la Lengua](https://portal.academiacanarialengua.org/wp-content/uploads/2022/04/Vocabulario-tradicional-de-la-Gomera-I.pdf), [DLE](https://dle.rae.es/cogotera) |
| ES | `coguelmo` | Se explica el uso de Salamanca con palabras comunes y se conserva el sentido de «colmo». [DLE](https://dle.rae.es/cog%C3%BCelmo), [colmo](https://dle.rae.es/colmo) |
| ES | `cogullada` | Se explica la papada del cerdo con una frase breve. [DLE](https://dle.rae.es/cogullada), [papada](https://dle.rae.es/papada) |

No se registran exclusiones nuevas en este lote.

## Lote 384

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cognocer` | Se explica como forma antigua de «conocer» y se simplifica el ejemplo. [DLE](https://dle.rae.es/cognocer) |
| ES | `cognombre` | Se conserva que es una palabra antigua y se explica como sobrenombre o apellido. [DLE](https://dle.rae.es/cognombre) |
| ES | `cognomen` | Se explica el sobrenombre romano y su posible uso familiar con frases sencillas. [DLE](https://dle.rae.es/cognomen) |
| ES | `cognomento` | Se explica directamente como nombre recibido por algo notable y se ajusta el ejemplo de Toledo. [DLE](https://dle.rae.es/cognomento) |
| ES | `cognoscente` | Se conserva el uso filosófico y se explica como la persona que conoce o puede conocer. [DLE](https://dle.rae.es/cognoscente) |
| ES | `cognoscibilidad` | Se conserva el campo de la filosofía y se explica como la posibilidad de conocer algo. [DLE](https://dle.rae.es/cognoscibilidad) |
| ES | `cognoscible` | Se cambia la definición por «que se puede conocer» y se acorta el ejemplo. [DLE](https://dle.rae.es/cognoscible) |
| ES | `cognoscitivo` | Se explica con palabras comunes cómo se relaciona con pensar, aprender y recordar. [DLE](https://dle.rae.es/cognoscitivo) |

No se registran exclusiones nuevas en este lote.

## Lote 383

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round2498-espartillo-colloquial-expression` | Se explica directamente el sentido coloquial confirmado por el DLE y se ajusta el ejemplo. [DLE](https://dle.rae.es/espartillo) |
| ES | `cogermano` | Se corrige el sentido: significa «primo hermano». Se indica que es una palabra antigua y se corrige su traducción. [DLE](https://dle.rae.es/cogermano), [primo hermano](https://dle.rae.es/primo) |
| ES | `cogestion` | Se explica con acciones sencillas y se añade el sentido de participación de los trabajadores. [DLE](https://dle.rae.es/cogesti%C3%B3n) |
| ES | `cogida` | Se conservan por separado el sentido taurino y el de recoger la cosecha. [DLE](https://dle.rae.es/cogida) |
| ES | `cogitabundo` | Se quitan las etiquetas y se conserva el significado directo «muy pensativo». [DLE](https://dle.rae.es/cogitabundo) |
| ES | `cogitar` | Se cambia «meditar detenidamente» por «pensar con cuidado» y se indica que es una palabra antigua. [DLE](https://dle.rae.es/cogitar) |
| ES | `cognaticio` | Se explica con palabras comunes a qué vínculos familiares se refiere. [DLE](https://dle.rae.es/cognaticio), [cognación](https://dle.rae.es/cognaci%C3%B3n) |
| ES | `cognitivo` | Se explica que se relaciona con pensar, aprender y recordar. [DLE](https://dle.rae.es/cognitivo) |

No se registran exclusiones nuevas en este lote.

## Lote 382

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cofrade` | Se quita la etiqueta y se explica directamente quién pertenece a una cofradía. [DLE](https://dle.rae.es/cofrade) |
| ES | `cofradero` | Se corrige el sentido y se explica su uso antiguo: avisar de los actos de una cofradía. [DLE](https://dle.rae.es/cofradero), [muñidor](https://dle.rae.es/mu%C3%B1idor) |
| ES | `cofradia` | Se explican por separado el grupo con un fin común y la hermandad religiosa. [DLE](https://dle.rae.es/cofrad%C3%ADa) |
| ES | `cofrear` | Se cambia «estregar» por «frotar» y se indica que es una palabra antigua. [DLE](https://dle.rae.es/cofrear) |
| ES | `cogedor` | Se define como una pala con mango y se conserva «recogedor». [DLE](https://dle.rae.es/cogedor) |
| ES | `cogedor-small-palm-scraper` | Se explica con palabras sencillas de qué material está hecho y para qué sirve. [DLE](https://dle.rae.es/cogedor) |
| ES | `cogedor-fireplace-scoop` | Se acorta la definición y se cambia «cucharón para brasas» por una opción más clara. [DLE](https://dle.rae.es/cogedor) |
| ES | `round3391-losilla-idiom` | Se conserva el sentido coloquial que confirma el DLE y se mejora el ejemplo. [DLE](https://dle.rae.es/losilla) |

No se registran exclusiones nuevas en este lote.

## Lote 381

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coercible` | Se quita la etiqueta y se explica con la idea de poder limitar algo. [DLE](https://dle.rae.es/coercible) |
| ES | `coercitivo` | Se quita la etiqueta gramatical y se explica qué efecto tiene. [DLE](https://dle.rae.es/coercitivo) |
| ES | `coetaneo` | Se explican por separado sus sentidos de edad y época. [DLE](https://dle.rae.es/coet%C3%A1neo) |
| ES | `coexistente` | Se explica que algo existe a la vez que otra cosa. [DLE](https://dle.rae.es/coexistente) |
| ES | `coexistir` | Se elimina la referencia al mismo lugar, que no aparece en la definición consultada. [DLE](https://dle.rae.es/coexistir) |
| ES | `coextenderse` | Se acorta la definición y se cambia el ejemplo abstracto por uno concreto. [DLE](https://dle.rae.es/coextenderse) |
| ES | `cofiador` | Se explica de forma directa la responsabilidad que comparte con otra persona. [DLE](https://dle.rae.es/cofiador) |
| ES | `cofinanciar` | Se usa «pagar» y se corrige el ejemplo roto de la fuente canónica. [DLE](https://dle.rae.es/cofinanciar) |

No se registran exclusiones nuevas en este lote.

## Lote 380

| Idioma | ID | Decisión |
|---|---|---|
| ES | `codigo-sms` | Se explica como un número que llega por mensaje para confirmar una operación. |
| ES | `codigo-promocional` | Se acorta la definición y se conserva el descuento como idea principal. |
| ES | `codigo-qr` | Se explica cómo se lee y se aclara que puede llevar información distinta. [GS1](https://support.gs1.org/support/solutions/articles/43000755322-what-is-the-main-difference-between-qr-code-and-gs1-data-matrix-) |
| ES | `codigo-swift` | Se separa qué identifica el código y para qué se usa. [SWIFT](https://www.swift.com/standards/data-standards/bic-business-identifier-code) |
| ES | `codirigir` | Se elimina la etiqueta gramatical y se explica directamente la acción. |
| ES | `codon` | Se cambia la explicación técnica por una descripción breve de sus tres partes y su función. [DLE](https://dle.rae.es/cod%C3%B3n) |
| ES | `coeducar` | Se simplifica la definición y se corrige el ejemplo, que tenía palabras sobrantes. [DLE](https://dle.rae.es/coeducar) |
| ES | `coercer` | Se quita la etiqueta gramatical y se explica la idea de obligar con presión. [DLE](https://dle.rae.es/coercer) |

No se registran exclusiones nuevas en este lote.

## Lote 379

| Idioma | ID | Decisión |
|---|---|---|
| ES | `codificador` | Se explican por separado el aparato o programa y la persona que ordena leyes. Se quita la etiqueta gramatical. [DLE](https://dle.rae.es/codificador) |
| ES | `codificar` | Se explican con palabras sencillas sus sentidos sobre mensajes y leyes. Se quita la etiqueta verbal. [DLE](https://dle.rae.es/codificar) |
| ES | `codigo-abierto` | Se conserva: explica que el programa permite consultar, cambiar y compartir el código, y que puede ser de pago o gratis. |
| ES | `codigo-civil` | Se sustituye «el libro» por «conjunto de leyes» para explicar mejor qué es. [BOE: Código Civil](https://www.boe.es/eli/es/rd/1889/07/24/%281%29/con/20250103) |
| ES | `codigo-barras` | Se cambia «saber qué es» por «identificar» y se quita la referencia poco clara a un papel. |
| ES | `codigo-de-seguridad-de-tarjetas-de-credito` | Se cambia «dígitos» por «cifras» y «operaciones sin presencia física» por un ejemplo de pago por internet. |
| ES | `codigo-fuente` | Se explica como texto con instrucciones que las personas pueden leer y cambiar. |
| ES | `codigo-penal` | Se sustituye «el libro que reúne todos los delitos» por una explicación breve y directa. [BOE: Código Penal](https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444&p=20260409&tn=2) |

No se registran exclusiones nuevas en este lote.

## Lote 378

| Idioma | ID | Decisión |
|---|---|---|
| ES | `codero` | Se explica el turno de riego y se indica que la palabra se usa en Aragón. [DLE](https://dle.rae.es/codero) |
| ES | `codeudor` | Se quita la etiqueta jurídica y se explica que comparte la responsabilidad de pagar la deuda. [DLE](https://dle.rae.es/codeudor) |
| ES | `codice` | Se quita «sustantivo masculino» y se explica el libro con palabras conocidas. Se simplifica el sinónimo como «libro escrito a mano» y se alinea el ejemplo. [DLE](https://dle.rae.es/c%C3%B3dice) |
| ES | `codiciable` | Se elimina la definición circular y se explica que muchas personas desean tenerlo. [DLE](https://dle.rae.es/codiciable) |
| ES | `codiciar` | Se elimina la etiqueta verbal y la restricción a bienes ajenos; se explica como desear algo con muchas ganas. Se simplifica el sinónimo y se cambia el ejemplo. [DLE](https://dle.rae.es/codiciar) |
| ES | `codicilar` | Se quita la etiqueta de derecho y se explica el término legal con una frase sencilla. [DLE](https://dle.rae.es/codicilar), [codicilo](https://dle.rae.es/codicilo) |
| ES | `codicologia` | Se sustituyen «ciencia» y «códices» por una explicación directa de los libros escritos a mano. [DLE](https://dle.rae.es/codicolog%C3%ADa) |
| ES | `codificable` | Se cambia «mediante» por «con» y se conserva el sinónimo que concuerda con el ejemplo. [DLE](https://dle.rae.es/codificable) |

No se registran exclusiones nuevas en este lote.

## Lote 377

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cocorronazo` | Se corrige el tipo de golpe: se da con los nudillos de la mano cerrada. Se conserva que se usa en Venezuela y se alinea la capa de rebase, que restauraba la definición anterior. [DLE](https://dle.rae.es/cocorronazo) |
| ES | `cocota` | Se corrige una definición sin respaldo: el DLE recoge «cabeza» en uso coloquial. Se ajustan sinónimo, ejemplo, traducción y categoría. [DLE](https://dle.rae.es/cocota) |
| ES | `cocotero` | Se quita la etiqueta gramatical y se explica directamente que es la palmera que da cocos. [DLE](https://dle.rae.es/cocotero) |
| ES | `cocotologia` | Se explica directamente que es hacer pajaritas de papel y se conserva que es una palabra poco usada. [DLE](https://dle.rae.es/cocotolog%C3%ADa) |
| ES | `cocteleria` | Se quitan las etiquetas y «arte y técnica»; se explican por separado los dos sentidos. El ejemplo muestra el bar, como el sinónimo elegido. [DLE](https://dle.rae.es/cocteler%C3%ADa) |
| ES | `codear` | Se explica el uso de los codos y el trato de igual a igual, sin la etiqueta «lenguaje informal». Se corrige la capa de rebase que restauraba el texto anterior. [DLE](https://dle.rae.es/codear) |
| ES | `codelincuente` | Se sustituyen «comisión» y «participa» por una explicación directa; se cambia «cómplice», que no es siempre equivalente. [DLE](https://dle.rae.es/codelincuente) |
| ES | `codeo` | Se explica la acción de mover o golpear con los codos y se simplifica el segundo sentido como «trato de igual a igual». El ejemplo muestra los codazos. [DLE](https://dle.rae.es/codeo), [codear](https://dle.rae.es/codear) |

No se registran exclusiones nuevas en este lote. «Cocota» permanece activa con un sentido documentado por el DLE.

## Lote 376

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cochinada` | Se explican sus dos sentidos con palabras comunes. El ejemplo muestra la suciedad y el sinónimo encaja. [DLE](https://dle.rae.es/cochinada) |
| ES | `cochineria` | Se cambia la definición circular por el sentido directo «cosa sucia o desagradable»; se conserva un ejemplo breve. [DLE](https://dle.rae.es/cochiner%C3%ADa), [cochinada](https://dle.rae.es/cochinada) |
| ES | `cochiquera` | Se quitan las etiquetas gramaticales y se explica directamente que es un lugar para guardar cerdos. [DLE](https://dle.rae.es/cochiquera) |
| ES | `cochitril` | Se explican por separado la habitación pequeña y sucia y el lugar donde se guardan cerdos. [DLE](https://dle.rae.es/cochitril) |
| ES | `cochizo` | Se cambia la etiqueta técnica por una explicación sencilla de la parte más valiosa de una mina. [DLE](https://dle.rae.es/cochizo) |
| ES | `cocinilla` | Se elimina la etiqueta gramatical y se explica que es una cocina pequeña que se puede llevar. [DLE](https://dle.rae.es/cocinilla) |
| ES | `cocobolo-valuable-hard-wood` | Se cambian «rojiza» y «carpintería» por palabras más comunes; se conserva su uso para fabricar muebles. [DLE](https://dle.rae.es/cocobolo) |
| ES | `cocorota` | Se explica directamente qué parte de la cabeza nombra y se conserva el uso para hablar de toda la cabeza. [DLE](https://dle.rae.es/cocorota) |

No se registran exclusiones nuevas en este lote.

## Lote 375

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cocedizo` | Se cambia la idea de rapidez por la de facilidad para cocer, que es el sentido del DLE; se reemplaza el ejemplo por una comida concreta. [DLE](https://dle.rae.es/cocedizo) |
| ES | `cocedor` | Se quitan las etiquetas gramaticales y se explican por separado la persona y el lugar. El ejemplo usa el sentido de lugar. [DLE](https://dle.rae.es/cocedor), [cocedero](https://dle.rae.es/cocedero) |
| ES | `cochambre` | Se quitan las etiquetas y se acortan los sentidos a suciedad grasienta y maloliente. «Mugre» y el ejemplo muestran el uso. [DLE](https://dle.rae.es/cochambre) |
| ES | `cochambroso` | Se explica directamente con «muy sucio» y se ajustan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cochambroso) |
| ES | `cochastro` | Se corrige un error de significado: no es un coche viejo, sino un jabalí lechal. Se define como cría de jabalí que aún toma leche. [DLE](https://dle.rae.es/cochastro) |
| ES | `coche-patrulla` | Se sustituye «vehículo» por «coche» y se explica para qué sirve con frases cortas. La RAE no recoge el compuesto; se mantiene el sentido de la ficha activa. [DLE: consulta exacta](https://dle.rae.es/coche-patrulla) |
| ES | `cochevira` | Se retira «sustantivo femenino» y se conserva una nota sencilla sobre su poco uso. [DLE](https://dle.rae.es/cochevira) |
| ES | `cochifrito` | Se conserva que es un plato de España y se explican los ingredientes y la preparación con palabras comunes. [DLE](https://dle.rae.es/cochifrito) |

No se registran exclusiones nuevas en este lote. «Cochastro» permanece activa con el sentido documentado por el DLE.

## Lote 367

| Idioma | ID | Decisión |
|---|---|---|
| ES | `clonico` | Se elimina la definición circular y se explica con palabras sencillas que se crea al copiar células o seres vivos. Se adapta el ejemplo. [DLE](https://dle.rae.es/cl%C3%B3nico) |
| ES | `clonico-identical-to-pattern` | Se conserva: la definición directa, el sinónimo «idéntico» y el ejemplo son claros y concuerdan. [DLE](https://dle.rae.es/cl%C3%B3nico) |
| ES | `cloquear` | Se quita la etiqueta verbal y se explica el sonido de la gallina con la onomatopeya «cloc, cloc». Se conserva «clocar» y el ejemplo. [DLE](https://dle.rae.es/cloquear) |
| ES | `cloqueo` | Se explica el sonido de la gallina sin «clueca» ni «onomatopeya». Se reemplaza ese término técnico en el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cloqueo) |
| ES | `cloro` | Se simplifica la explicación del elemento químico y se cambia el ejemplo para que hable del símbolo Cl. [DLE](https://dle.rae.es/cloro) |
| ES | `cloro-bleach-cleaning-liquid` | Se sustituye «hipoclorito» por un uso concreto y se conserva «lejía» como sinónimo. [DLE](https://dle.rae.es/lej%C3%ADa) |

No se registran exclusiones nuevas en este lote.

## Lote 368

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cloroacetico` | Se reemplaza la explicación técnica por una frase directa sobre el ácido. El DLE no recoge el lema; se contrasta el compuesto con [PubChem](https://pubchem.ncbi.nlm.nih.gov/compound/300). [Consulta del DLE](https://dle.rae.es/cloroac%C3%A9tico) |
| ES | `clota` | Se cambia «hoya» por «hoyo», se conserva la nota de uso en Aragón y se adapta el ejemplo. [DLE](https://dle.rae.es/clota) |
| ES | `clown` | Se eliminan las etiquetas gramaticales y de origen; se explica directamente que es un payaso de circo. [DLE](https://dle.rae.es/clown) |
| ES | `clueco` | Se elimina la etiqueta gramatical, se explica «empollar» y se corrige el ejemplo: el DLE habla de gallinas y otras aves, no de gallos. [DLE](https://dle.rae.es/clueco) |
| ES | `cluniacense` | Se sustituye «orden monástica» por «orden» y se conserva el ejemplo claro con «monje de Cluny». [DLE](https://dle.rae.es/cluniacense) |
| ES | `coaccion` | Se explica la fuerza, la presión o la amenaza sin afirmar que todo acuerdo firmado así sea inválido. Se adapta el ejemplo. [DLE](https://dle.rae.es/coacci%C3%B3n) |

No se registran exclusiones nuevas en este lote.

## Lote 369

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coaccionar` | Se quitan la etiqueta jurídica y la advertencia sobre leyes; se explica directamente qué hace la persona y se adapta el ejemplo. [DLE](https://dle.rae.es/coaccionar) |
| ES | `coacervar` | Se conserva: la definición, el sinónimo «amontonar» y el ejemplo son claros y concuerdan. [DLE](https://dle.rae.es/coacervar) |
| ES | `coacreedor` | Se conserva la definición sencilla y se pone primero el sinónimo que ya expresa el ejemplo: «uno de los acreedores». [DLE](https://dle.rae.es/coacreedor) |
| ES | `coactivo` | Se elimina la etiqueta gramatical y «coacción»; se explica la obligación con palabras directas y se adapta el ejemplo. [DLE](https://dle.rae.es/coactivo) |
| ES | `coacusado` | Se conserva la definición y se cambia «coprocesado», menos común, por «otra persona acusada» en el sinónimo y el ejemplo. [DLE](https://dle.rae.es/coacusado) |
| ES | `coadjutor` | Se conserva la definición y el ejemplo claros; se elimina la variante poco común «coadyutor». [DLE](https://dle.rae.es/coadjutor) |

No se registran exclusiones nuevas en este lote.

## Lote 370

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coadunar` | Se explica directamente la acción y se rehace el ejemplo para que «reunir» lo sustituya de forma natural. [DLE](https://dle.rae.es/coadunar) |
| ES | `coadyuvar` | Se retiran la etiqueta gramatical y la nota de construcción; se explica la ayuda de forma directa. [DLE](https://dle.rae.es/coadyuvar) |
| ES | `coagulacion` | Se explica el proceso en líquidos y su función en la sangre, sin «hemostasia» ni notas de uso médico. [DLE](https://dle.rae.es/coagulaci%C3%B3n) |
| ES | `coagular` | Se retiran las etiquetas gramaticales y se explican los usos de hacer sólido un líquido y volverse sólido. El ejemplo concuerda con «cuajar». [DLE](https://dle.rae.es/coagular) |
| ES | `coagulo` | Se acorta la explicación clínica a la masa de sangre y su función; se simplifica el ejemplo. [DLE](https://dle.rae.es/co%C3%A1gulo) |
| ES | `coalescente` | Se elimina la etiqueta técnica y se explica directamente cómo gotas o partículas se unen. Se ajustan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/coalescente) |
| ES | `coaligarse` | Se retira la etiqueta gramatical, se prioriza «aliarse» y se elimina «coligarse», menos común. [DLE](https://dle.rae.es/coaligarse) |
| ES | `coartada` | Se acorta la explicación jurídica y se sustituyen «alegación» y «prueba de presencia» por palabras más sencillas. [DLE](https://dle.rae.es/coartada) |

No se registran exclusiones nuevas en este lote.

## Lote 371

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coartador` | Se explican con palabras sencillas sus usos como cualidad y como persona; se adapta el ejemplo. [DLE](https://dle.rae.es/coartador) |
| ES | `coartar` | Se retiran la etiqueta gramatical y el sinónimo condicional; se explica directamente la limitación. [DLE](https://dle.rae.es/coartar) |
| ES | `coautor` | Se conserva el sentido de crear una obra y se añade, en otra frase, el uso para quien comete un delito con otra persona. [DLE](https://dle.rae.es/coautor) |
| ES | `coaxial` | Se elimina la etiqueta técnica y se explica la idea del eje común con un ejemplo más breve. [DLE](https://dle.rae.es/coaxial) |
| ES | `cobaltico` | Se explica el uso químico con palabras directas; PubChem identifica el ion cobáltico como Co³⁺. [PubChem](https://pubchem.ncbi.nlm.nih.gov/compound/105146) |
| ES | `cobalto` | Se acorta la definición y se cambia «elemento metálico» por «metal»; se alinea el ejemplo. [DLE](https://dle.rae.es/cobalto) |
| ES | `cobaltoterapia` | Se quita el detalle técnico y temporal; queda el tratamiento con radiación de cobalto-60. [DLE](https://dle.rae.es/cobaltoterapia) |
| ES | `cobardear` | Se retiran las etiquetas gramatical y de registro; se explica directamente el miedo. [DLE](https://dle.rae.es/cobardear) |

No se registran exclusiones nuevas en este lote.

## Lote 372

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cobardica` | Se cambia «timorato» por «miedoso» y se conserva la referencia a España, útil para entender su uso. [DLE](https://dle.rae.es/cobardica) |
| ES | `cobardon` | Se retiran la etiqueta gramatical, la explicación del aumentativo y sinónimos menos comunes; se simplifica el ejemplo. [DLE](https://dle.rae.es/cobard%C3%B3n) |
| ES | `cobayo` | Se acorta la descripción y se separa en frases la información sobre su uso como mascota y en experimentos. [DLE](https://dle.rae.es/cobayo), [cobaya](https://dle.rae.es/cobaya) |
| ES | `cobertera` | Se reduce la definición a su uso como tapa de una olla o recipiente; se alinea el ejemplo con «tapa». [DLE](https://dle.rae.es/cobertera) |
| ES | `cobertero` | Se explica con palabras comunes y se conserva activa la voz antigua; se simplifican el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cobertero) |
| ES | `cobertor` | Se acorta la explicación a la tela que protege o da calor; se corrige también el shard que sobrescribía la definición. [DLE](https://dle.rae.es/cobertor) |
| ES | `cobertura-movil` | Se acorta la definición y se elimina la repetición del ejemplo sin añadir «en un lugar». [DLE](https://dle.rae.es/cobertura) |
| ES | `cobijador` | Se retira la etiqueta gramatical y se explican sus usos como cualidad, persona o cosa protectora. Se alinea el ejemplo. [DLE](https://dle.rae.es/cobijar) |

No se registran exclusiones nuevas en este lote.

## Exclusiones registradas durante el lote 303

La lista editorial creció mientras se regeneraba el runtime. Estas entradas constan ahora como excluidas por alcance, pero aún aparecían en el runtime de esa compilación. `avechucho` también tiene un sentido despectivo referido a una persona; `avellana` tiene además un sentido minero. Esos sentidos quedan señalados para comprobar si requieren fichas independientes.

| Idioma | ID | Motivo y evidencia |
|---|---|---|
| ES | `aspidistra` | Nombre de una planta ornamental. [DLE](https://dle.rae.es/aspidistra) |
| ES | `asturion` | Nombre de un esturión o de un caballo pequeño. [DLE](https://dle.rae.es/asturi%C3%B3n) |
| ES | `atabaca` | Nombre regional de la altabaca, una planta. [DLE](https://dle.rae.es/atabaca) |
| ES | `atahorma` | Nombre antiguo del aguilucho, un ave. [DLE](https://dle.rae.es/atahorma) |
| ES | `atramuz` | Nombre del altramuz, la planta y su fruto. [DLE](https://dle.rae.es/atramuz) |
| ES | `avechucho` | Nombre de un ave; el DLE también recoge un sentido despectivo referido a una persona. [DLE](https://dle.rae.es/avechucho) |
| ES | `avellana` | Fruto del avellano; el DLE recoge además un sentido minero. [DLE](https://dle.rae.es/avellana) |
| ES | `azofaifo` | Variante de «azufaifo», nombre de un árbol. [DLE](https://dle.rae.es/azofaifo) |
| ES | `azufaifa` | Fruto del azufaifo. [DLE](https://dle.rae.es/azufaifa) |
| ES | `babosilla` | Nombre poco usado de una babosa. [DLE](https://dle.rae.es/babosilla) |
| ES | `badian` | Nombre de un árbol cuyas semillas se usan como condimento. [DLE](https://dle.rae.es/badi%C3%A1n) |
| ES | `baladre` | Nombre de la adelfa, un arbusto. [DLE](https://dle.rae.es/baladre) |


## Lote 373

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cobijar` | Se quita la etiqueta verbal y se separan los sentidos de dar refugio y cubrir para proteger. [DLE](https://dle.rae.es/cobijar) |
| ES | `cobijera` | Se corrige el sentido de «manta»: el DLE recoge dos usos antiguos para una mujer de cámara o alcahueta. Se simplifican la definición, el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cobijera) |
| ES | `cobrable` | Se explica que puede reclamarse el pago y se reemplaza el ejemplo metalingüístico. [DLE](https://dle.rae.es/cobrable) |
| ES | `cobranza` | Se explica directamente como cobro o gestión para que se pague una deuda; se alinea el ejemplo con «cobro». [DLE](https://dle.rae.es/cobranza) |
| ES | `cobreado` | Se sustituye «acción y efecto de» por una explicación directa del proceso y su resultado; se corrige el ejemplo. [DLE](https://dle.rae.es/cobreado), [cobrear](https://dle.rae.es/cobrear) |
| ES | `cobrear` | Se simplifica «recubrir» como «cubrir» y se reemplaza el ejemplo metalingüístico. [DLE](https://dle.rae.es/cobrear) |
| ES | `cobrizo` | Se acorta la definición y se reemplaza el ejemplo metalingüístico por una situación concreta. [DLE](https://dle.rae.es/cobrizo) |
| ES | `cocador` | Se sustituyen «cocos», «carantoñas» y «zalamero» por palabras más comunes; se conserva su uso antiguo y coloquial. [DLE](https://dle.rae.es/cocador), [cocar](https://dle.rae.es/cocar) |

No se registran exclusiones nuevas en este lote. «Cobijera» permanece activa con el sentido que documenta el DLE.
## Lote 374

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cocaina` | Se cambia la explicación química por una definición directa; se conserva un ejemplo sobre sus efectos en la salud. [DLE](https://dle.rae.es/coca%C3%ADna) |
| ES | `cocainomania` | Se quita «término antiguo» y se explica directamente como adicción a la cocaína. [DLE](https://dle.rae.es/cocainoman%C3%ADa) |
| ES | `cocainomano` | Se usa una descripción centrada en la persona y un sinónimo sencillo; se conserva una nota breve sobre posible uso ofensivo, acorde con la guía de lenguaje sobre adicciones. [DLE](https://dle.rae.es/cocain%C3%B3mano), [NIDA: Words Matter](https://nida.nih.gov/sites/default/files/nidamed_words_matter_terms.pdf) |
| ES | `cocama-tupi-guarani-language` | Se cambia el nombre técnico de la familia lingüística por una explicación directa. [DLE](https://dle.rae.es/cocama) |
| ES | `cocar` | Se retiran «cocos» y «carantoñas»; se explica qué hace la persona y se conserva su uso antiguo y coloquial. [DLE](https://dle.rae.es/cocar) |
| ES | `coccineo` | Se corrige la fuente: el DLE lo relaciona con el púrpura, no con el escarlata; se explica el color con palabras comunes. [DLE](https://dle.rae.es/cocc%C3%ADneo), [púrpura](https://dle.rae.es/p%C3%BArpura) |
| ES | `coceador` | Se retiran las etiquetas gramaticales y se explica «cocear» con palabras comunes. [DLE](https://dle.rae.es/coceador) |
| ES | `cocear` | Se cambia «coces» por «patadas» y se añade el sentido coloquial de rechazar algo. [DLE](https://dle.rae.es/cocear) |

No se registran exclusiones nuevas en este lote.

## Exclusiones registradas después del lote 304

| Idioma | ID | Motivo y evidencia |
|---|---|---|
| ES | `crustaceo` | Como sustantivo, nombra un grupo de animales; el adjetivo «que tiene costra» queda señalado para revisar si necesita una ficha aparte. [DLE](https://dle.rae.es/crust%C3%A1ceo) |
| ES | `ctenoforo` | Nombre de un animal marino que también se usa para el grupo taxonómico. [DLE](https://dle.rae.es/cten%C3%B3foro) |
| ES | `cuculiforme` | Nombre de un ave o del grupo de aves al que pertenece. [DLE](https://dle.rae.es/cuculiforme) |
| ES | `cuatropea-four-footed-animal-1378` | La definición de origen lo identifica como animal; no se encontró una entrada exacta en el DLE. [Consulta del DLE](https://dle.rae.es/?w=cuatropea) |
| ES | `cruza-result-of-crossbreeding` | La ficha se refiere al cruce de animales; el DLE da ejemplos de cruzas de ganado. [DLE](https://dle.rae.es/cruza) |
| ES | `detienebuey` | El DLE remite a la gatuña, una planta. [DLE](https://dle.rae.es/detienebuey) |
| ES | `diaquenio` | Término botánico para un fruto formado por dos aquenios unidos. [DLE](https://dle.rae.es/diaquenio) |
| ES | `dibranquial` | Describe moluscos cefalópodos y se usa para el grupo taxonómico. [DLE](https://dle.rae.es/dibranquial) |
| ES | `dionea` | El DLE la identifica con la atrapamoscas, una planta. [DLE](https://dle.rae.es/dionea) |
## Exclusiones registradas después del lote 305

| Idioma | ID | Motivo y evidencia |
|---|---|---|
| ES | `dondiego` | Nombre de una planta. [DLE](https://dle.rae.es/dondiego) |
| ES | `dulcamara` | Nombre de una planta trepadora tóxica. [DLE](https://dle.rae.es/dulcamara) |
| ES | `elaterio` | El DLE lo identifica con el cohombrillo amargo, una planta. [DLE](https://dle.rae.es/elaterio) |
| ES | `emperador-pez` | La ficha se refiere al pez emperador, un pez marino. [DLE](https://dle.rae.es/emperador) |
| ES | `endrina` | Fruto del endrino. [DLE](https://dle.rae.es/endrino) |
| ES | `endrino` | Nombre de un ciruelo silvestre. [DLE](https://dle.rae.es/endrino) |
| ES | `enebrina` | Fruto del enebro. [DLE](https://dle.rae.es/enebrina) |
| ES | `enebro` | Nombre de un arbusto. [DLE](https://dle.rae.es/enebro) |
| ES | `enredadera` | Planta trepadora que se enreda en otras plantas o soportes. [DLE](https://dle.rae.es/enredadera) |
| ES | `eperlano` | Nombre de un pez de los mares del norte de Europa. [DLE](https://dle.rae.es/eperlano) |
| ES | `equisetineo` | Relativo a un grupo de plantas. [DLE](https://dle.rae.es/equiset%C3%ADneo) |
| ES | `eringe` | Nombre de una planta. [DLE](https://dle.rae.es/eringe) |
| ES | `eritroxilaceo` | Relativo a un grupo de árboles y arbustos. [DLE](https://dle.rae.es/eritroxil%C3%A1ceo) |
| ES | `ervato` | El DLE lo identifica con el servato, una planta. [DLE](https://dle.rae.es/ervato) |
| ES | `escabiosa` | Nombre de varias plantas. [DLE](https://dle.rae.es/escabiosa) |
| ES | `round2458-escatofago-animal` | Describe a un animal que ingiere excrementos. [DLE](https://dle.rae.es/escat%C3%B3fago) |
| ES | `round2476-escualido-zoologia` | Describe un pez del grupo de los escualos. [DLE](https://dle.rae.es/escu%C3%A1lido) |
| ES | `round2476-escualo` | Nombre de un pez del grupo de los escuálidos. [DLE](https://dle.rae.es/escualo) |
| ES | `round2477-escudete-nenufar` | Sentido específico que el DLE identifica con el nenúfar; la palabra tiene otros sentidos aparte. [DLE](https://dle.rae.es/escudete) |
| ES | `round2478-escuerzo-anfibio` | Sentido referido al sapo; el DLE recoge además un uso despectivo para una persona. [DLE](https://dle.rae.es/escuerzo) |
| ES | `round2480-escupina-molusco` | Nombre de un molusco bivalvo. [DLE](https://dle.rae.es/escupi%C3%B1a) |
| ES | `round2481-escusa-res-pastor` | Sentido referido a ganado; el DLE también recoge otros usos de «escusa». [DLE](https://dle.rae.es/escusa) |
| ES | `esfenisciforme` | Relativo a pingüinos y otras aves que no vuelan. [DLE](https://dle.rae.es/esfenisciforme) |
| ES | `round2492-espadin-fish` | Sentido referido a un pez parecido a la sardina; el DLE recoge además una espada estrecha. [DLE](https://dle.rae.es/espad%C3%ADn) |
| ES | `esparraguera` | Sentido referido a la planta; el DLE también recoge sentidos para personas que cultivan o venden espárragos. [DLE](https://dle.rae.es/esparraguero) |
| ES | `esparver` | Nombre del gavilán, un ave. [DLE](https://dle.rae.es/esparver) |
## Exclusiones incorporadas en el lote 300

La lista editorial actualizada el 24 de noviembre de 2026 excluye estos nombres de plantas, árboles, frutos y animales, además de términos taxonómicos. Las entradas están ausentes del runtime regenerado. Se enlaza la consulta del DLE que respalda la clasificación; `abrepuno` aparece en el DLE como `abrepuño`, y `oliva` ya constaba en una revisión anterior antes de aplicarse el criterio de alcance actualizado.

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abrepuno` | Excluida por alcance; el DLE recoge la forma relacionada «abrepuño» como planta. [DLE](https://dle.rae.es/abrepu%C3%B1o) |
| ES | `abietaceo` | Excluido por alcance; el DLE lo identifica con las pináceas y señala que se usó como nombre taxonómico. [DLE](https://dle.rae.es/abiet%C3%A1ceo) |
| ES | `alhucena` | Excluida por alcance; el DLE recoge «alhuceña» como planta. [DLE](https://dle.rae.es/alhuce%C3%B1a) |
| ES | `alpiste` | Excluida por alcance; el DLE recoge la planta y su semilla. [DLE](https://dle.rae.es/alpiste) |
| ES | `aron` | Excluida por alcance; el DLE remite a «aro», nombre de planta. [DLE](https://dle.rae.es/aron) |
| ES | `arzolla` | Excluida por alcance; el DLE la define como planta y también recoge un segundo sentido relacionado con un cardo. [DLE](https://dle.rae.es/arzolla) |
| ES | `artanita` | Excluida por alcance; el DLE la identifica con el ciclamen. [DLE](https://dle.rae.es/artanita) |
| ES | `asnacho` | Excluida por alcance; el DLE la define como planta y también la relaciona con la gatuña. [DLE](https://dle.rae.es/asnacho) |
| ES | `asperilla` | Excluida por alcance; el DLE la define como planta. [DLE](https://dle.rae.es/asperilla) |
| ES | `avispon` | Excluida por alcance; el DLE define «avispón» como una especie de avispa. [DLE](https://dle.rae.es/avisp%C3%B3n) |
| ES | `ayua` | Excluida por alcance; el DLE la define como árbol. [DLE](https://dle.rae.es/ay%C3%BAa) |
| ES | `bada` | Excluida por alcance; el DLE recoge su uso antiguo como «rinoceronte». [DLE](https://dle.rae.es/bada) |
| ES | `brionia` | Excluida por alcance; el DLE la define como planta. [DLE](https://dle.rae.es/brionia) |
| ES | `bovido` | Excluida por alcance; el DLE describe «bóvido» como grupo de mamíferos. [DLE](https://dle.rae.es/b%C3%B3vido) |
| ES | `bufalo` | Excluida por alcance; el DLE define «búfalo» como animal. [DLE](https://dle.rae.es/b%C3%BAfalo) |
| ES | `calaminta` | Excluida por alcance; el DLE la define como hierba. [DLE](https://dle.rae.es/calaminta) |
| ES | `coniza` | Excluida por alcance; el DLE la define como planta. [DLE](https://dle.rae.es/coniza) |
| ES | `coronillo` | Excluida por alcance; el DLE lo define como arbusto. [DLE](https://dle.rae.es/coronillo) |
| ES | `correyuela` | Excluida por alcance; el DLE remite a «correhuela», una planta. [DLE](https://dle.rae.es/correyuela) |
| ES | `crisantemo` | Excluida por alcance; el DLE recoge la planta y su flor. [DLE](https://dle.rae.es/crisantemo) |
| ES | `dictamo` | Excluida por alcance; el DLE lo define como arbusto y recoge otras plantas con ese nombre. [DLE](https://dle.rae.es/d%C3%ADctamo) |
| ES | `equiseto` | Excluida por alcance; el DLE lo define como nombre de un grupo de plantas. [DLE](https://dle.rae.es/equiseto) |
| ES | `gradiolo` | Excluida por alcance según la decisión editorial; no se encontró una entrada exacta en el DLE. [Consulta del DLE](https://dle.rae.es/?w=grad%C3%ADolo) |
| ES | `grajilla` | Excluida por alcance; el DLE la define como ave. [DLE](https://dle.rae.es/grajilla) |
| ES | `iguedo` | Excluida por alcance; el DLE lo define como animal cabrío. [DLE](https://dle.rae.es/ig%C3%BCedo) |
| ES | `mirsinaceo` | Excluida por alcance; el DLE lo describe como grupo de plantas. [DLE](https://dle.rae.es/mirsin%C3%A1ceo) |
| ES | `malvaceo` | Excluido por alcance; el DLE lo describe como planta y recoge la forma plural como nombre de un grupo taxonómico. [DLE](https://dle.rae.es/malv%C3%A1ceo) |
| ES | `mostajo` | Excluida por alcance; el DLE lo define como árbol. [DLE](https://dle.rae.es/mostajo) |
| ES | `nastuerzo-planta` | Excluida por alcance; el DLE remite a «mastuerzo», nombre de planta. [DLE](https://dle.rae.es/nastuerzo) |
| ES | `oliva` | Actualizada su situación: ya constaba en una revisión anterior y ahora se excluye por el criterio de alcance. [DLE](https://dle.rae.es/oliva) |
| ES | `psitacida` | Excluida por alcance; el DLE la define como grupo de aves. [DLE](https://dle.rae.es/psit%C3%A1cida) |
| ES | `psitacida-2` | Excluida por alcance; el DLE define «psitácida» como grupo de aves. [DLE](https://dle.rae.es/psit%C3%A1cida) |
| ES | `round3434-malagueta-tree` | Excluida por alcance según la decisión editorial; el DLE recoge «malagueta» como nombre de planta. [DLE](https://dle.rae.es/malagueta) |
| ES | `round3567-mesto-rebollo` | Excluida por alcance; el DLE recoge «mesto» como árbol híbrido. [DLE](https://dle.rae.es/mesto) |
| ES | `viverrido` | Excluida por alcance; el DLE lo define como grupo de mamíferos. [DLE](https://dle.rae.es/viv%C3%A9rrido) |
| ES | `yuglandaceo` | Excluido por alcance; el DLE lo define como grupo de árboles y señala su uso como nombre taxonómico. [DLE](https://dle.rae.es/yugland%C3%A1ceo) |
| EN | `caprifoliaceous` | Excluida por alcance; la definición la vincula con la familia vegetal Caprifoliaceae. [Collins, *caprifoliaceous*](https://www.collinsdictionary.com/us/dictionary/english/caprifoliaceous) |
| EN | `saxifragaceous` | Excluida por alcance; significa «perteneciente a la familia vegetal Saxifragaceae». [Collins, *saxifragaceous*](https://www.collinsdictionary.com/us/dictionary/english/saxifragaceous) |
| EN | `round2473-magnoliaceous` | Excluida por alcance; «magnoliaceous» significa «relativo a la familia vegetal Magnoliaceae». [Collins, *magnoliaceous*](https://www.collinsdictionary.com/us/dictionary/english/magnoliaceous) |
| EN | `borage-family-adj` | Excluida por alcance; la definición la vincula con la familia botánica Boraginaceae. [NCBI MeSH, Boraginaceae](https://meshb.nlm.nih.gov/record/ui?ui=D028082) |
| ES | `aroideo` | Excluido por alcance; el DLE lo define como relativo a la familia de las aráceas. [DLE](https://dle.rae.es/aroideo) |
| ES | `campanulaceo` | Excluido por alcance; el DLE lo define como relativo a las campanuláceas. [DLE](https://dle.rae.es/campanul%C3%A1ceo) |
| ES | `caprifoliaceo` | Excluido por alcance; el DLE lo define como relativo a las caprifoliáceas. [DLE](https://dle.rae.es/caprifoli%C3%A1ceo) |
| ES | `colquicaceo` | Excluido por alcance; el DLE lo define como relativo a las colquicáceas. [DLE](https://dle.rae.es/colquic%C3%A1ceo) |
| ES | `cupresaceo` | Excluido por alcance; el DLE lo define como relativo a las cupresáceas. [DLE](https://dle.rae.es/cupres%C3%A1ceo) |
| ES | `cupulifero` | Excluido por alcance; el DLE lo relaciona con plantas cupulíferas, como robles y castaños. [DLE](https://dle.rae.es/cupul%C3%ADfero) |
| ES | `droseraceo` | Excluido por alcance; el DLE lo define como relativo a las droseráceas. [DLE](https://dle.rae.es/droser%C3%A1ceo) |
| ES | `equisetaceo` | Excluido por alcance; el DLE lo define como relativo a las equisetáceas. [DLE](https://dle.rae.es/equiset%C3%A1ceo) |
| ES | `fagaceo` | Excluido por alcance; el DLE lo define como relativo a las fagáceas. [DLE](https://dle.rae.es/fag%C3%A1ceo) |
| ES | `felido` | Excluido por alcance; el DLE lo define como relativo a los félidos, una familia de mamíferos. [DLE](https://dle.rae.es/f%C3%A9lido) |
| ES | `mirtaceo` | Excluido por alcance; el DLE lo define como relativo a las mirtáceas. [DLE](https://dle.rae.es/mirt%C3%A1ceo) |
| ES | `monimiaceo` | Excluido por alcance; el DLE lo define como relativo a las monimiáceas. [DLE](https://dle.rae.es/monimi%C3%A1ceo) |
| ES | `moraceo` | Excluido por alcance; el DLE lo define como relativo a las moráceas. [DLE](https://dle.rae.es/mor%C3%A1ceo) |
| ES | `oleaceo` | Excluido por alcance; el DLE lo define como relativo a las oleáceas. [DLE](https://dle.rae.es/ole%C3%A1ceo) |
| ES | `oxalidaceo` | Excluido por alcance; el DLE lo define como relativo a las oxalidáceas. [DLE](https://dle.rae.es/oxalid%C3%A1ceo) |
| ES | `pontederiaceo` | Excluido por alcance; el DLE lo define como relativo a las pontederiáceas. [DLE](https://dle.rae.es/pontederi%C3%A1ceo) |
| ES | `sapotaceo` | Excluido por alcance; el DLE lo define como relativo a las sapotáceas. [DLE](https://dle.rae.es/sapot%C3%A1ceo) |
| ES | `verbenaceo` | Excluido por alcance; el DLE lo define como relativo a las verbenáceas. [DLE](https://dle.rae.es/verben%C3%A1ceo) |

| ES | `aborton` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye por alcance. El DLE recoge sentidos sobre un animal nacido antes de tiempo y su piel. [DLE](https://dle.rae.es/abort%C3%B3n) |
| ES | `abrunal` | Excluido por la decisión editorial de alcance; no se encontró una entrada exacta en el DLE. [Consulta del DLE](https://dle.rae.es/abrunal) |
| ES | `acalia` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE la define como planta. [DLE](https://dle.rae.es/acalia) |
| ES | `acantio` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE lo define como cardo. [DLE](https://dle.rae.es/acantio) |
| ES | `acebuche` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE lo define como árbol. [DLE](https://dle.rae.es/acebuche) |
| ES | `acebuchina` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE la define como fruto del acebuche. [DLE](https://dle.rae.es/acebuchina) |
| ES | `acerola` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE la define como fruto. [DLE](https://dle.rae.es/acerola) |
| ES | `acerolo` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE lo define como árbol. [DLE](https://dle.rae.es/acerolo) |
| ES | `acetin` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye según el criterio de alcance editorial. [Consulta del DLE](https://dle.rae.es/acet%C3%ADn) |
| ES | `acaro` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE lo define como arácnido y lo usa como taxón. [DLE](https://dle.rae.es/%C3%A1caro) |
| ES | `acridido` | Actualizada su situación: ya constaba en una revisión activa; ahora se excluye porque el DLE lo define como grupo de insectos. [DLE](https://dle.rae.es/acr%C3%ADdido) |
| ES | `agerato` | Excluido por alcance; el DLE lo define como planta. [DLE](https://dle.rae.es/ag%C3%A9rato) |
| ES | `agnocasto` | Excluido por alcance; el DLE lo identifica con el sauzgatillo, una planta. [DLE](https://dle.rae.es/agnocasto) |
| ES | `agracejina` | Excluida por alcance; el DLE la define como fruto del agracejo. [DLE](https://dle.rae.es/agracejina) |
| ES | `agrazon` | Excluido por alcance; el DLE recoge varios sentidos de plantas y frutos, además de un uso figurado. [DLE](https://dle.rae.es/agraz%C3%B3n) |
| ES | `agrecillo` | Excluido por alcance; el DLE lo identifica con el agracejo. [DLE](https://dle.rae.es/agrecillo) |
| ES | `agreta` | Excluida por alcance; el DLE la remite a la acedera, una planta. [DLE](https://dle.rae.es/agreta) |
| ES | `agriaz` | Excluido por alcance; el DLE lo identifica con el cinamomo, un árbol. [DLE](https://dle.rae.es/agriaz) |
| ES | `agrifolio` | Excluido por alcance; el DLE lo identifica con el acebo, un árbol. [DLE](https://dle.rae.es/agrifolio) |
| ES | `agrion` | Excluido por alcance; el DLE lo vincula con el agriaz y también recoge un sentido veterinario. [DLE](https://dle.rae.es/agri%C3%B3n) |
| ES | `aguamala` | Excluida por alcance; el DLE la identifica con la medusa. [DLE](https://dle.rae.es/aguamala) |
| ES | `aguamar` | Excluido por alcance; el DLE lo identifica con la medusa. [DLE](https://dle.rae.es/aguamar) |
| ES | `aguin` | Excluido por alcance; el DLE lo identifica con el tejo, un árbol. [DLE](https://dle.rae.es/agu%C3%ADn) |
| ES | `ailanto` | Excluido por alcance según la decisión editorial; el DLE recoge el ailanto como árbol. [DLE](https://dle.rae.es/ailanto) |
## Exclusiones coincidentes con la compilación anterior

La lista editorial siguió creciendo después de la última compilación. Estas 13 fichas todavía aparecían en sus índices; la siguiente compilación debe retirarlas. Se enlaza el DLE para registrar el motivo de alcance. En «nepente», «oblada» y «ostra» hay sentidos adicionales; «ontina» y «orobanca» tienen definiciones fuente que no coinciden con el DLE, por lo que conviene revisar esas fichas si se reconsidera su exclusión.

| Idioma | ID | Motivo y evidencia |
|---|---|---|
| ES | `nepente` | El DLE recoge una hierba carnívora y una bebida mitológica. [DLE](https://dle.rae.es/nepente) |
| ES | `oblada-pez` | El DLE recoge «oblada» como pez; también distingue otra entrada para una ofrenda a los difuntos. [DLE](https://dle.rae.es/oblada) |
| ES | `ocra` | Planta cultivada cuyo fruto se usa en guisos. [DLE](https://dle.rae.es/ocra) |
| ES | `olivarda` | Ave y planta. [DLE](https://dle.rae.es/olivarda) |
| ES | `olivillo` | Arbusto de las Antillas. [DLE](https://dle.rae.es/olivillo) |
| ES | `onagra` | Arbusto. [DLE](https://dle.rae.es/onagra) |
| ES | `ontina` | El DLE la define como planta; la definición fuente actual la describe como una persona que gasta demasiado. [DLE](https://dle.rae.es/ontina) |
| ES | `orobanca` | El DLE la define como planta parásita; la definición fuente actual la describe como un juego de cartas. [DLE](https://dle.rae.es/orobanca) |
| ES | `oropendola` | Nombre de un ave. [DLE](https://dle.rae.es/orop%C3%A9ndola) |
| ES | `orozuz` | Planta cuya raíz se usa para obtener un jugo dulce. [DLE](https://dle.rae.es/orozuz) |
| ES | `ortiga` | Planta que tiene pelos que irritan la piel. [DLE](https://dle.rae.es/ortiga) |
| ES | `osteictio` | Término zoológico para los peces con esqueleto óseo. [DLE](https://dle.rae.es/oste%C3%ADctio) |
| ES | `ostra` | Molusco y su concha; el DLE también recoge un uso coloquial para una persona retraída. [DLE](https://dle.rae.es/ostra) |
| ES | `abedul` | Árbol; el DLE también recoge su madera. [DLE](https://dle.rae.es/abedul) |
| ES | `abiar` | Remite a «manzanilla loca», una planta. [DLE](https://dle.rae.es/abiar), [manzanilla loca](https://dle.rae.es/manzanilla) |
| ES | `ahogaviejas` | La ficha fuente lo definía como planta, pero el lema no aparece en el DLE; se excluye por falta de verificación léxica. [Consulta del DLE](https://dle.rae.es/?w=ahogaviejas) |
| ES | `ajebe` | Voz desusada para «jebe» y nombre antiguo de la hevea, un árbol. [DLE](https://dle.rae.es/ajebe) |
| ES | `albarcoquero` | Variante de «albaricoquero», nombre de un árbol. [DLE](https://dle.rae.es/albarcoquero), [albaricoquero](https://dle.rae.es/albaricoquero) |
| ES | `albaricoquero` | Árbol que da albaricoques; también se usa su madera. [DLE](https://dle.rae.es/albaricoquero) |
| ES | `alcabota` | Nombre regional andaluz de una planta llamada «cabezuela». [DLE](https://dle.rae.es/alcabota), [cabezuela](https://dle.rae.es/cabezuela) |
| ES | `alcamar` | Nombre de un ave rapaz americana. [DLE](https://dle.rae.es/alcamar) |
| ES | `alcanforero` | Árbol del que se extrae alcanfor. [DLE](https://dle.rae.es/alcanforero) |
| ES | `alfilerillo` | Nombre de varias plantas y de un insecto que ataca el tabaco. [DLE](https://dle.rae.es/alfilerillo) |

## Exclusiones retiradas en la compilación de las 19:08

Estas quince entradas seguían activas en los índices anteriores. La compilación de las 19:08 las retiró del runtime. Se conserva la evidencia y se anotan los sentidos adicionales y las diferencias con las fichas fuente para evitar confundirlos con la acepción que motivó cada decisión.

| Idioma | ID | Motivo y evidencia |
|---|---|---|
| ES | `tangerina` | El DLE remite a la mandarina, un fruto. [DLE](https://dle.rae.es/tangerina) |
| ES | `tartago` | El DLE recoge una planta y también sentidos de disgusto o chasco pesado. [DLE](https://dle.rae.es/t%C3%A1rtago) |
| ES | `tellina` | Molusco marino parecido a una almeja; la ficha fuente lo llama mejillón. [DLE](https://dle.rae.es/tellina), [telina](https://dle.rae.es/telina) |
| ES | `round5103-tijereta-bird` | La ficha fuente y una acepción del DLE nombran un ave marina. [DLE](https://dle.rae.es/tijereta) |
| ES | `tijereta` | La ficha fuente corresponde al insecto; el DLE también recoge el ave y un zarcillo de vid. [DLE](https://dle.rae.es/tijereta) |
| ES | `tijerilla` | El DLE la define como un zarcillo de la vid, aunque la ficha fuente la describe como insecto. [DLE](https://dle.rae.es/tijerilla) |
| ES | `tilo` | Árbol del que se obtiene la tila. [DLE](https://dle.rae.es/tilo) |
| ES | `tipa` | Árbol sudamericano; el DLE también recoge un cesto argentino. [DLE](https://dle.rae.es/tipa) |
| ES | `tipula` | La forma acentuada «típula» nombra un insecto; el lema sin tilde no figura en el DLE. [Consulta del DLE](https://dle.rae.es/tipula), [típula](https://dle.rae.es/t%C3%ADpula) |
| ES | `toba-thistle` | La ficha fuente recoge el sentido de cardo; «toba» tiene otros sentidos de roca y costra. [DLE](https://dle.rae.es/toba) |
| ES | `tijeruela` | El DLE la define como zarcillo de la vid; la ficha fuente describe un cuchillo. [DLE](https://dle.rae.es/tijeruela) |
| ES | `vieira` | Molusco comestible y su concha; el DLE recoge ambos sentidos. Conviene revisar si el uso como alimento necesita una ficha aparte. [DLE](https://dle.rae.es/vieira) |
| ES | `viviparo` | Adjetivo de zoología para un animal cuyas crías se desarrollan dentro de la madre. No nombra una especie. [DLE](https://dle.rae.es/viv%C3%ADparo) |
| ES | `yute` | Planta y fibra textil; el DLE también recoge el tejido hecho con esa fibra. Conviene revisar esos usos de material. [DLE](https://dle.rae.es/yute) |
| ES | `zapote-edible-fruit` | Fruto dulce del zapote. [DLE](https://dle.rae.es/zapote) |
## Lote 462

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coreografico` | Explicado directamente como algo relacionado con los pasos de baile; ajustados sinónimo y ejemplo. [DLE](https://dle.rae.es/coreogr%C3%A1fico) |
| ES | `coriaceo` | Simplificada la comparación con el cuero y aclarado el sentido botánico; ajustados ejemplo y sinónimos. [DLE](https://dle.rae.es/cori%C3%A1ceo) |
| ES | `coribante` | Explicado como sacerdote que bailaba en las fiestas de Cibeles; simplificados sinónimo y ejemplo. [DLE](https://dle.rae.es/coribante) |
| ES | `corifeo` | Simplificado el sentido del coro y conservado el uso como líder o portavoz; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/corifeo) |
| ES | `corindon` | Explicado como piedra muy dura usada para pulir; conservadas sus variedades rubí y zafiro, y sincronizados los sinónimos en las capas editoriales. [DLE](https://dle.rae.es/corind%C3%B3n) |
| ES | `corladura` | Explicados por separado el barniz y la técnica; ajustados sinónimo y ejemplo. [DLE](https://dle.rae.es/corladura) |
| ES | `corma` | Simplificados el sentido del cepo y el uso figurado; expresada con sencillez la marca de uso poco frecuente. [DLE](https://dle.rae.es/corma) |
| ES | `cornaca` | Explicado directamente como quien doma, guía y cuida elefantes; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/cornaca) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones nuevas en este lote. La exclusión `entunarse` corresponde a la ficha «Entuñarse»: la RAE marca su uso como regional de Salamanca y la guía excluye regionalismos. [DLE](https://dle.rae.es/entu%C3%B1arse)
## Lote 463

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cornada` | Separados el golpe y la herida en frases breves; aclarado «herida de asta» como «herida de cuerno». [DLE](https://dle.rae.es/cornada) |
| ES | `cornalina` | Simplificada la descripción del color y explicado su uso para adornos. [DLE](https://dle.rae.es/cornalina) |
| ES | `cornalon` | Explicado directamente como toro o vaca con cuernos muy grandes; retirado el sinónimo ambiguo «cornudo». [DLE](https://dle.rae.es/cornal%C3%B3n) |
| ES | `cornamenta` | Simplificada la definición y conservado un sinónimo de uso común; actualizado el ejemplo para que coincida. [DLE](https://dle.rae.es/cornamenta) |
| ES | `corneador` | Explicado directamente como quien ataca con los cuernos; reducido el sinónimo a una forma clara. [DLE](https://dle.rae.es/corneador) |
| ES | `cornear` | Retirada la etiqueta gramatical y explicado el verbo con palabras corrientes; simplificados sinónimo y ejemplo. [DLE](https://dle.rae.es/cornear) |
| ES | `cornete` | Simplificada la explicación anatómica y retirado un sinónimo poco claro. [DLE](https://dle.rae.es/cornete) |
| ES | `cornetin` | Simplificada la descripción musical y militar en tres frases cortas; sincronizadas las capas editoriales que la sobrescribían. [DLE](https://dle.rae.es/cornet%C3%ADn) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones nuevas.
## Lote 464

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cornucopia` | Sustituida la explicación simbólica extensa por una descripción directa de la vasija y su uso como adorno. [DLE](https://dle.rae.es/cornucopia) |
| ES | `cornupeta` | Simplificados los sentidos del animal con cuernos y del uso como adjetivo; retirado el sinónimo no estándar y revisado el ejemplo. [DLE](https://dle.rae.es/corn%C3%BApeta) |
| ES | `cornupeto` | Excluida: la fuente la identifica como variante no estándar y el DLE no recoge el lema; remite a «cornúpeta». [DLE](https://dle.rae.es/corn%C3%BApeto) |
| ES | `cornuto` | Explicado directamente como animal con cuernos; simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cornuto) |
| ES | `corpachon` | Revisión de seguimiento del lote 313: se conserva la definición sencilla, se expresa con claridad el uso informal y se retira «cuerpo corpulento». [DLE](https://dle.rae.es/corpach%C3%B3n) |
| ES | `corpezuelo` | Explicado como cuerpo pequeño y conservada la marca de uso poco frecuente; sustituidos sinónimo y ejemplo metalingüístico. [DLE](https://dle.rae.es/corpezuelo) |
| ES | `corporalidad` | Separados y simplificados los sentidos de presencia física y condición de tener cuerpo; actualizado el ejemplo. [DLE](https://dle.rae.es/corporalidad) |
| ES | `corporeizar` | Sustituida la expresión abstracta «dar cuerpo» por una explicación concreta; reducido el sinónimo a «materializar». [DLE](https://dle.rae.es/corporeizar) |

Se revisaron siete fichas activas; `corpachon` ya constaba en el lote 313 y se volvió a revisar. `cornupeto` estaba activa antes de la revisión y se excluyó con la evidencia indicada.
## Lote 465

| Idioma | ID | Decisión |
|---|---|---|
| ES | `corporeo` | Quitadas las etiquetas gramaticales y la repetición del lema; explicados por separado los dos sentidos. [DLE](https://dle.rae.es/corp%C3%B3reo) |
| ES | `corporificar` | Explicado directamente como dar forma física a algo que no la tiene; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/corporificar) |
| ES | `corporizar` | Simplificada la explicación de cómo una idea o algo no material adquiere forma; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/corporizar) |
| ES | `corpusculo` | Simplificada la explicación de su tamaño; retirados sinónimos que nombraban tipos o ejemplos, no equivalentes claros. [DLE](https://dle.rae.es/corp%C3%BAsculo) |
| ES | `correazo` | Quitada la etiqueta gramatical y conservados dos sinónimos más claros. [DLE](https://dle.rae.es/correazo) |
| ES | `corredero` | Explicado directamente como algo que se desliza por un carril; retirada la acepción de carril, que corresponde a «corredera». [DLE](https://dle.rae.es/corredero) |
| ES | `corredizo` | Simplificado el sentido referido sobre todo a un nudo; retirados sinónimos poco ajustados a ese uso. [DLE](https://dle.rae.es/corredizo) |
| ES | `corredura` | Explicada como la parte del líquido que rebosa al medirlo; actualizado el ejemplo para mostrar esa situación. [DLE](https://dle.rae.es/corredura) |

Las ocho fichas estaban activas en el runtime; `correveidile` y `corriveras` ya constaban en lotes anteriores y se revisaron de nuevo. No se añadieron exclusiones.
## Lote 466

| Idioma | ID | Decisión |
|---|---|---|
| ES | `correero` | Quitada la etiqueta gramatical y explicado directamente el oficio; retirado un sinónimo especializado. [DLE](https://dle.rae.es/correero) |
| ES | `corregidor` | Simplificados el sentido de «que corrige» y los dos usos históricos, sin eliminar la función de administrar justicia. [DLE](https://dle.rae.es/corregidor) |
| ES | `correlato` | Sustituida la explicación metalingüística por «elemento que se corresponde con otro»; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/correlato) |
| ES | `corresponsabilidad` | Quitada la etiqueta gramatical y conservado el sentido de responsabilidad compartida. [DLE](https://dle.rae.es/corresponsabilidad) |
| ES | `corretear` | Acortada la definición activa y sincronizada su corrección editorial; la fuente conserva aparte el uso regional de «perseguir». [DLE](https://dle.rae.es/corretear) |
| ES | `correteo` | Explicado directamente como acción de correr de un lado a otro; retirado «persecución» por no encajar con el ejemplo. [DLE](https://dle.rae.es/correteo) |
| ES | `corretero` | Explicado como quien corre de un lado a otro por juego; expresado con sencillez su uso informal y revisados sinónimo y ejemplo. [DLE](https://dle.rae.es/corretero) |

Las ocho fichas estaban activas en el runtime; `correoso` ya figuraba en la auditoría y se volvió a revisar. No se añadieron exclusiones.
## Lote 467

| Idioma | ID | Decisión |
|---|---|---|
| ES | `correton` | Explicados directamente sus dos sentidos; ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/corret%C3%B3n) |
| ES | `correturnos` | Quitada la etiqueta gramatical y cambiado «librar» por «tener el día libre»; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/correturnos) |
| ES | `correveidile` | Revisada de nuevo: explicados directamente sus dos sentidos; conservado el uso informal sin etiqueta y revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/correveidile) |
| ES | `correveras` | Quitadas la etiqueta gramatical y la explicación del origen; conservado el sinónimo regional y ajustado el ejemplo. [DLE](https://dle.rae.es/correver%C3%A1s) |
| ES | `corrigendo` | Simplificada la explicación de la persona que cumple una pena o recibe corrección; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/corrigendo) |
| ES | `corrillo` | Explicado directamente como grupo apartado para conversar; retirado un sinónimo poco conocido. [DLE](https://dle.rae.es/corrillo) |
| ES | `corriveras` | Revisada de nuevo: conservado su uso en Asturias y explicado el juguete directamente; actualizado el rebase editorial, los sinónimos y el ejemplo. [DLE](https://dle.rae.es/corriver%C3%A1s) |
| ES | `corroedor` | Explicado directamente el desgaste gradual; retirado un sinónimo especializado y ajustado el ejemplo. [DLE](https://dle.rae.es/corroedor) |

Las ocho fichas estaban activas en el runtime; `correveidile` y `corriveras` ya constaban en lotes anteriores y se revisaron de nuevo. No se añadieron exclusiones.

## Lote 468

| Idioma | ID | Decisión |
|---|---|---|
| ES | `corroer` | Simplificados sus sentidos de desgaste y sufrimiento; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/corroer) |
| ES | `corrosivo` | Explicados directamente sus sentidos material y figurado; retirados sinónimos menos claros. [DLE](https://dle.rae.es/corrosivo) |
| ES | `corrugar` | Explicado como formar surcos; conservado el sentido menos usado de «arrugar». [DLE](https://dle.rae.es/corrugar) |
| ES | `corruptela` | Explicada como práctica deshonesta o mala costumbre; retirado un sinónimo difícil. [DLE](https://dle.rae.es/corruptela) |
| ES | `corruptible` | Explicados los sentidos de estropearse y aceptar dinero para actuar mal; corregidos sinónimos y ejemplo. [DLE](https://dle.rae.es/corruptible) |
| ES | `corseteria` | Quitada la etiqueta gramatical y explicadas directamente la tienda y la fábrica; actualizado el ejemplo. [DLE](https://dle.rae.es/corseter%C3%ADa) |
| ES | `cortacesped` | Quitada la etiqueta gramatical, conservado en palabras sencillas el uso femenino y ajustados sinónimos y ejemplo. [DLE](https://dle.rae.es/cortac%C3%A9sped) |
| ES | `cortadura` | Simplificados los sentidos con palabras conocidas y conservadas las acepciones de papel, montaña, minería y defensa. [DLE](https://dle.rae.es/cortadura) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 469

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cortafrio` | Quitada la etiqueta gramatical; simplificada la herramienta y mantenido el ajuste editorial que elimina «cortafierro». [DLE](https://dle.rae.es/cortafr%C3%ADo) |
| ES | `cortaplumas` | Quitada la etiqueta gramatical y explicados su uso antiguo y el actual; retirado un sinónimo poco común. [DLE](https://dle.rae.es/cortaplumas) |
| ES | `cortapuros` | Quitada la etiqueta gramatical y aclarado qué punta corta el utensilio. [DLE](https://dle.rae.es/cortapuros) |
| ES | `cortaunas` | Explicado directamente el utensilio; retirado el sinónimo repetido y simplificado el ejemplo del sinónimo. [DLE](https://dle.rae.es/corta%C3%BA%C3%B1as) |
| ES | `cortedad` | Explicados en dos frases sus sentidos de poca extensión, falta de capacidad o valor y timidez; revisados sinónimos. [DLE](https://dle.rae.es/cortedad) |
| ES | `cortejador` | Sustituida la explicación de «cortejar» por una frase directa y sencilla; retirados sinónimos menos claros. [DLE](https://dle.rae.es/cortejador) |
| ES | `cortesania` | Explicada directamente como trato amable y respetuoso; retirados términos menos conocidos y actualizado el ejemplo. [DLE](https://dle.rae.es/cortesan%C3%ADa) |
| ES | `cortijo` | Quitada la etiqueta gramatical y explicadas con palabras sencillas la finca y su ubicación; simplificados sinónimos y ejemplo. [DLE](https://dle.rae.es/cortijo) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 470

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cortisquear` | Quitada la etiqueta gramatical y explicado directamente el acto de hacer cortes; ajustados los ejemplos. [DLE](https://dle.rae.es/cortisquear) |
| ES | `cortocircuitar` | Simplificados los sentidos eléctrico y figurado; revisados el sinónimo y los ejemplos. [DLE](https://dle.rae.es/cortocircuitar) |
| ES | `corusco` | Explicado como algo que brilla; conservado su uso en textos poéticos con palabras sencillas. [DLE](https://dle.rae.es/corusco) |
| ES | `corveta` | Quitada la etiqueta gramatical y explicado directamente el movimiento del caballo. [DLE](https://dle.rae.es/corveta) |
| ES | `corvetear` | Explicado directamente el movimiento del caballo; retiradas expresiones circulares o poco precisas. [DLE](https://dle.rae.es/corvetear) |
| ES | `corvino` | Simplificados los sentidos referido al cuervo y referido al pez; ajustado un ejemplo poco natural. [DLE](https://dle.rae.es/corvino) |
| ES | `corvo` | Simplificados sus sentidos de forma, herramienta y parte de la pierna; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/corvo) |
| ES | `coscorron` | Simplificado el sentido activo del golpe y sus sinónimos. La corrección editorial existente deja fuera el uso chileno del poroto, que no se presenta como activo. [DLE](https://dle.rae.es/coscorr%C3%B3n) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 471

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cosechador` | Quitada la etiqueta gramatical y explicados sus usos como adjetivo y como persona. [DLE](https://dle.rae.es/cosechador) |
| ES | `cosechadora` | Quitada la etiqueta gramatical y simplificada la explicación de la máquina. [DLE](https://dle.rae.es/cosechador) |
| ES | `cosicosa` | Revisada de nuevo: conservados su sentido de acertijo y el uso informal; retirado un sinónimo poco conocido. [DLE](https://dle.rae.es/cosicosa) |
| ES | `cosmetico` | Simplificados los usos de producto, conjunto, aplicación y sentido figurado en dos frases. [DLE](https://dle.rae.es/cosm%C3%A9tico) |
| ES | `cosmogonia` | Explicados directamente el relato mítico y la teoría científica sobre el origen del universo. [DLE](https://dle.rae.es/cosmogon%C3%ADa) |
| ES | `cosmogonico` | Sustituida la explicación gramatical por una frase directa sobre el origen del universo. [DLE](https://dle.rae.es/cosmog%C3%B3nico) |
| ES | `cosmografico` | Sustituida la explicación gramatical por una frase directa sobre la descripción del universo. [DLE](https://dle.rae.es/cosmogr%C3%A1fico) |
| ES | `cosmologico` | Sustituida la explicación gramatical por una frase directa sobre el origen y la estructura del universo. [DLE](https://dle.rae.es/cosmol%C3%B3gico) |

Las ocho fichas estaban activas; `cosicosa` ya constaba en un lote anterior y se revisó de nuevo. No se añadieron exclusiones.
## Lote 472

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cosmonauta` | Quitada la etiqueta gramatical y explicada directamente la persona y su misión. [DLE](https://dle.rae.es/cosmonauta) |
| ES | `cosmonautico` | Sustituida la explicación gramatical por una frase directa sobre los viajes espaciales. [DLE](https://dle.rae.es/cosmon%C3%A1utico) |
| ES | `cosmopolita` | Revisada de nuevo y sincronizada la capa de rebase; explicados los sentidos de persona, lugar y ser vivo. [DLE](https://dle.rae.es/cosmopolita) |
| ES | `cosmopolitismo` | Explicada directamente la actitud de sentirse parte del mundo y abrirse a otras culturas. [DLE](https://dle.rae.es/cosmopolitismo) |
| ES | `cospel` | Quitada la etiqueta gramatical y explicada la pieza de metal con palabras conocidas. [DLE](https://dle.rae.es/cospel) |
| ES | `cosquillar` | Quitada la etiqueta gramatical y simplificados sus sentidos de cosquillas y sensación agradable. [DLE](https://dle.rae.es/cosquillar) |
| ES | `cosquillear` | Simplificados sus sentidos de hacer cosquillas y causar otra sensación agradable. [DLE](https://dle.rae.es/cosquillear) |
| ES | `cosquilloso` | Explicados directamente los sentidos de sensibilidad a las cosquillas y facilidad para ofenderse; ajustado el ejemplo del sinónimo. [DLE](https://dle.rae.es/cosquilloso) |

Las ocho fichas estaban activas; `cosmopolita` ya constaba en un lote anterior y se revisó de nuevo. No se añadieron exclusiones.
## Lote 473

| Idioma | ID | Decisión |
|---|---|---|
| ES | `costalada` | Quitada la etiqueta gramatical y simplificada la caída como causa del golpe. [DLE](https://dle.rae.es/costalada) |
| ES | `costanero` | Explicados sus usos de costa, cuesta y avenida en femenino; ajustados los sinónimos al ejemplo. [DLE](https://dle.rae.es/costanero) |
| ES | `costarriquenismo` | Simplificados los sentidos de palabra o uso, identidad y apego a Costa Rica; sincronizada la corrección de sinónimos y ejemplo. [DLE](https://dle.rae.es/costarrique%C3%B1ismo) |
| ES | `costeador` | Quitadas las etiquetas gramaticales y metalingüísticas; explicados los usos de pago y navegación. [DLE](https://dle.rae.es/costeador) |
| ES | `costero` | Sustituida la explicación gramatical por usos directos de la costa y navegación. [DLE](https://dle.rae.es/costero) |
| ES | `costumbrismo` | Explicado directamente como arte o literatura que muestra costumbres; simplificados los sinónimos. [DLE](https://dle.rae.es/costumbrismo) |
| ES | `costurero` | Quitada la etiqueta gramatical y separadas en dos frases la persona y la caja o mueble. [DLE](https://dle.rae.es/costurero) |
| ES | `costuron` | Quitada la etiqueta gramatical y explicado directamente como una costura grande y mal hecha. [DLE](https://dle.rae.es/costur%C3%B3n) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.
## Lote 474

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cotarro` | Sustituida la etiqueta de registro por «habla informal» y explicados sus sentidos con palabras directas. [DLE](https://dle.rae.es/cotarro) |
| ES | `cotejable` | Quitada la etiqueta gramatical; explicado como algo que se puede comparar con otra cosa. [DLE](https://dle.rae.es/cotejable) |
| ES | `cotejar` | Explicada directamente la acción de comparar y se mantienen ejemplos y sinónimos pertinentes. [DLE](https://dle.rae.es/cotejar) |
| ES | `cotejo` | Quitadas etiquetas metalingüísticas y simplificado el sentido común y el uso jurídico. [DLE](https://dle.rae.es/cotejo) |
| ES | `cotera` | Quitada la etiqueta gramatical; conservado el sentido de cerro bajo y empinado. [DLE](https://dle.rae.es/cotera) |
| ES | `cotidianeidad` | Explicado como los hechos y actividades de la vida diaria; se conserva la relación con «cotidianidad». [DLE](https://dle.rae.es/cotidianeidad) |
| ES | `cotidianidad` | Quitada la etiqueta gramatical y explicada con una frase directa. [DLE](https://dle.rae.es/cotidianidad) |
| ES | `cotillo` | Quitada la etiqueta gramatical y descrita la parte de la herramienta con palabras sencillas. [DLE](https://dle.rae.es/cotillo) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones. Se detectó que `cotar` está en la fuente canónica, pero no en el runtime; queda pendiente aclarar su estado y no se considera exclusión editorial sin evidencia.

## Lote 475

| Idioma | ID | Decisión |
|---|---|---|
| ES | `coton` | Quitada la etiqueta gramatical y descrita la tela con los rasgos que recoge el diccionario. [DLE](https://dle.rae.es/cot%C3%B3n) |
| ES | `coturno` | Simplificado el calzado antiguo y separado el uso literario en una frase breve. [DLE](https://dle.rae.es/coturno) |
| ES | `covacha` | Simplificados sus dos sentidos activos y cambiado el ejemplo para que muestre el de cueva pequeña. [DLE](https://dle.rae.es/covacha) |
| ES | `coxis` | Quitadas las etiquetas gramatical y anatómica; descrita su ubicación con palabras conocidas. [DLE](https://dle.rae.es/coxis) |
| ES | `coyunda` | Quitadas las etiquetas gramaticales y separados los sentidos de atar animales y sujetar cosas. [DLE](https://dle.rae.es/coyunda) |
| ES | `coyuntero` | Simplificado el trabajo con animales unidos; se conserva el sentido rural. [Vocabulario local](https://www.tubilladellago.com/vocabulario.html) |
| ES | `coyuntura` | Quitada la etiqueta gramatical y explicados en frases breves los sentidos de articulación, situación y oportunidad. [DLE](https://dle.rae.es/coyuntura) |
| ES | `coyuntural` | Quitada la etiqueta gramatical; explicado como algo que depende de las circunstancias de un momento. [DLE](https://dle.rae.es/coyuntural) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 476

| Idioma | ID | Decisión |
|---|---|---|
| ES | `craneoencefalico` | Quitada la explicación gramatical y simplificada la definición médica, que conserva los términos anatómicos necesarios. [DLE](https://dle.rae.es/craneoencef%C3%A1lico) |
| ES | `crapula` | Explicadas directamente la persona y la conducta; adaptado el ejemplo para que muestre el sentido de persona. [DLE](https://dle.rae.es/cr%C3%A1pula) |
| ES | `craqueo` | Sustituida la explicación técnica extensa por una frase directa y cambiado el ejemplo de sinónimo por una forma en español. [DLE](https://dle.rae.es/craqueo) |
| ES | `crascitar` | Quitada la etiqueta verbal y explicado el sonido del cuervo; se conserva la corrección de sinónimos y se usa «graznar» en el ejemplo alternativo. [DLE](https://dle.rae.es/crascitar) |
| ES | `crayon` | Quitada la etiqueta gramatical y descrito el objeto con palabras directas. [DLE](https://dle.rae.es/cray%C3%B3n) |
| ES | `crecedero` | Quitada la etiqueta gramatical y simplificado el sentido activo; no se añadió el sentido de ropa infantil. [DLE](https://dle.rae.es/crecedero) |
| ES | `crecepelo` | Quitadas las etiquetas gramatical y coloquial; explicado como producto que se usa para intentar que crezca el pelo. [DLE](https://dle.rae.es/crecepelo) |
| ES | `credulidad` | Explicada directamente la facilidad de creer sin pruebas; conservado el sentido antiguo con una nota sencilla. [DLE](https://dle.rae.es/credulidad) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 477

| Idioma | ID | Decisión |
|---|---|---|
| ES | `creedero` | Simplificadas las dos acepciones y cambiado el sinónimo del ejemplo por una palabra más común. [DLE](https://dle.rae.es/creedero) |
| ES | `creedor` | Explicados directamente los sentidos de creer con facilidad y exigir el cumplimiento de una obligación antigua. [DLE](https://dle.rae.es/creedor) |
| ES | `creendero` | Quitadas las etiquetas gramaticales y de uso; explicado como hombre recomendado o apoyado. [DLE](https://dle.rae.es/creendero) |
| ES | `crehuela` | Quitada la etiqueta gramatical y sustituido el término «crea» por «tela». [DLE](https://dle.rae.es/crehuela) |
| ES | `cremar` | Alineada la fuente canónica con la corrección editorial activa, que ya explicaba la palabra en lenguaje directo. [DLE](https://dle.rae.es/cremar) |
| ES | `crematistica` | Quitada la etiqueta gramatical y simplificados los sentidos de interés por el dinero y la filosofía aristotélica. [DLE](https://dle.rae.es/cremat%C3%ADstica) |
| ES | `crematistico` | Quitada la etiqueta gramatical y explicado como algo relacionado con dinero o riqueza. [DLE](https://dle.rae.es/cremat%C3%ADstico) |
| ES | `crencha` | Quitada la etiqueta gramatical y separados con claridad la raya y los mechones de cabello. [DLE](https://dle.rae.es/crencha) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 478

| Idioma | ID | Decisión |
|---|---|---|
| ES | `crenchar` | Explicado como hacer una raya en el pelo y cambiado el ejemplo por una acción cotidiana. [DLE](https://dle.rae.es/crenchar) |
| ES | `crepitar` | Quitada la etiqueta gramatical y descrito el sonido con una imagen conocida. [DLE](https://dle.rae.es/crepitar) |
| ES | `creso` | Quitada la etiqueta gramatical y la explicación histórica; explicado directamente como hombre muy rico. [DLE](https://dle.rae.es/creso) |
| ES | `crestado` | Quitada la etiqueta gramatical y simplificada la definición a «que tiene cresta». [DLE](https://dle.rae.es/crestado) |
| ES | `crestomatia` | Quitadas las etiquetas gramatical y de uso; explicada como colección de textos para enseñar o aprender. [DLE](https://dle.rae.es/crestomat%C3%ADa) |
| ES | `crestudo` | Separados el sentido de tener mucha cresta y el uso como insulto. [DLE](https://dle.rae.es/crestudo) |
| ES | `cretaceo` | Quitada la explicación gramatical y resumido como propio del período Cretácico. [DLE](https://dle.rae.es/cret%C3%A1ceo) |
| ES | `cretacico` | Quitadas las etiquetas de especialidad y resumidos el período y el uso adjetivo. [DLE](https://dle.rae.es/cret%C3%A1cico) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 479

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cretinez` | Quitada la etiqueta gramatical y resumida como tontería o necedad. [DLE](https://dle.rae.es/cretinez) |
| ES | `cretona` | Quitada la etiqueta de especialidad y explicados en dos frases el material y sus usos. [DLE](https://dle.rae.es/cretona) |
| ES | `criazon` | Explicados con palabras sencillas sus sentidos activos y actualizado el ejemplo para que corresponda a la servidumbre doméstica. [DLE](https://dle.rae.es/criaz%C3%B3n) |
| ES | `cribar` | Separados en frases breves los sentidos de separar, seleccionar y hacer pruebas médicas. [DLE](https://dle.rae.es/cribar) |
| ES | `cribo` | Quitada la etiqueta gramatical y explicado como utensilio con agujeros para separar tamaños. [DLE](https://dle.rae.es/cribo) |
| ES | `cric` | Simplificado el uso actual y explicado el sentido antiguo de artillería con palabras directas. [DLE](https://dle.rae.es/cric) |
| ES | `crica` | Quitada la etiqueta gramatical y explicado directamente el sentido anatómico. [DLE](https://dle.rae.es/crica) |
| ES | `cricri` | Quitada la etiqueta de onomatopeya y explicados el sonido y su imitación. [DLE](https://dle.rae.es/cricr%C3%AD) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 480

| Idioma | ID | Decisión |
|---|---|---|
| ES | `criminar` | Quitada la etiqueta verbal y explicados en frases directas los sentidos de acusar y censurar. [DLE](https://dle.rae.es/criminar) |
| ES | `criminologico` | Explicado como algo relacionado con el estudio de los delitos y sus causas; quitado el sinónimo que repetía la entrada. [DLE](https://dle.rae.es/criminol%C3%B3gico) |
| ES | `crinado` | Corregida la acepción según el DLE: en literatura, «que tiene el pelo largo»; alineados sinónimos y ejemplo. [DLE](https://dle.rae.es/crinado) |
| ES | `crinar` | Quitada la etiqueta verbal y separadas las acciones de peinar y desenredar o limpiar pelo o lana. [DLE](https://dle.rae.es/crinar) |
| ES | `crinera` | Quitada la etiqueta gramatical y precisada su ubicación en el cuello del caballo. [DLE](https://dle.rae.es/crinera) |
| ES | `crinolina` | Simplificados sus sentidos de tela de crin y falda interior que daba volumen. [DLE](https://dle.rae.es/crinolina) |
| ES | `criptografico` | Explicado con palabras directas como algo que usa códigos para proteger información; ajustado el sinónimo de ejemplo. [DLE](https://dle.rae.es/criptogr%C3%A1fico) |
| ES | `cripton` | Simplificada la definición y conservados el símbolo químico y el número atómico. [Real Academia de Ingeniería](https://diccionario.raing.es/es/lema/cript%C3%B3n) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 481

| Idioma | ID | Decisión |
|---|---|---|
| ES | `crisalida` | Quitadas las etiquetas de zoología y explicado directamente como la etapa inmóvil antes de ser adulto. [DLE](https://dle.rae.es/cris%C3%A1lida) |
| ES | `crismar` | Explicados directamente sus sentidos religiosos; se conserva que es una palabra antigua y se aclara «crisma» como aceite. [DLE](https://dle.rae.es/crismar) |
| ES | `crismon` | Quitadas las etiquetas gramatical y religiosa; descrito el símbolo con palabras directas. [DLE](https://dle.rae.es/crism%C3%B3n) |
| ES | `crisneja` | Explicados los sentidos de trenza de cabello y cuerda trenzada; ajustado el ejemplo al segundo uso. [DLE](https://dle.rae.es/crizneja) |
| ES | `crisolada` | Quitada la etiqueta gramatical y acortada la definición de la cantidad de metal fundido. [DLE](https://dle.rae.es/crisolada) |
| ES | `crisolito` | Quitadas las etiquetas gramatical y geológica; simplificados el material y el uso como piedra preciosa. [DLE](https://dle.rae.es/cris%C3%B3lito) |
| ES | `crispante` | Quitada la etiqueta gramatical y reducido el sentido a irritar o molestar. [DLE](https://dle.rae.es/crispante) |
| ES | `crispar` | Quitada la etiqueta gramatical y separados en frases breves los sentidos físico e informal; simplificado el ejemplo. [DLE](https://dle.rae.es/crispar) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 482

| Idioma | ID | Decisión |
|---|---|---|
| ES | `crispir` | Quitadas las etiquetas gramatical y de especialidad; explicado directamente el uso de pintura y brocha dura. [DLE](https://dle.rae.es/crispir) |
| ES | `cristaleria` | Quitada la etiqueta gramatical y separados los sentidos de tienda, conjunto de objetos y vajilla. [DLE](https://dle.rae.es/cristaler%C3%ADa) |
| ES | `cristalografia` | Quitadas las etiquetas gramatical y geológica; explicado como el estudio de las formas de los cristales. [DLE](https://dle.rae.es/cristalograf%C3%ADa) |
| ES | `cristalografico` | Quitadas las etiquetas gramatical y geológica; explicado con una referencia sencilla a la forma de los cristales. [DLE](https://dle.rae.es/cristalogr%C3%A1fico) |
| ES | `cristero` | No está activo: se conserva la exclusión editorial previa por su uso histórico muy específico; el DLE lo limita a la rebelión mexicana de 1926–1929. [DLE](https://dle.rae.es/cristero) |
| ES | `cristianar` | Quitada la etiqueta gramatical y explicado directamente como bautizar a alguien. [DLE](https://dle.rae.es/cristianar) |
| ES | `cristino` | Quitadas las etiquetas gramatical e histórica; resumido como partidario de Isabel II en la guerra carlista. [DLE](https://dle.rae.es/cristino) |
| ES | `crisuela` | Quitada la etiqueta gramatical y reemplazados los nombres técnicos de las piezas del candil por una explicación directa. [DLE](https://dle.rae.es/crisuela) |

Siete fichas estaban activas en el runtime; `cristero` ya estaba excluida editorialmente. No se añadieron exclusiones.

## Lote 483

| Idioma | ID | Decisión |
|---|---|---|
| ES | `crisuelo` | No está activo: se conserva la exclusión editorial previa; el DLE marca la voz como desusada. [DLE](https://dle.rae.es/crisuelo) |
| ES | `criteriologico` | Quitadas las etiquetas gramatical y filosófica; explicado con palabras directas cómo se decide si algo es verdadero. [DLE](https://dle.rae.es/criteriol%C3%B3gico), [criteriología](https://dle.rae.es/criteriolog%C3%ADa) |
| ES | `criticable` | Quitada la etiqueta gramatical y simplificados la definición y los sinónimos. [DLE](https://dle.rae.es/criticable) |
| ES | `criticador` | Quitada la etiqueta gramatical; se conserva que es poco usada con palabras sencillas. [DLE](https://dle.rae.es/criticador) |
| ES | `criticastro` | Quitadas las etiquetas gramatical y despectiva; descrito directamente como insulto. [DLE](https://dle.rae.es/criticastro) |
| ES | `criticidad` | Quitada la etiqueta gramatical y explicado como gravedad o importancia de una situación. [DLE](https://dle.rae.es/criticidad) |
| ES | `criticismo` | Quitadas las etiquetas gramatical y filosófica; separados en dos frases sus sentidos y simplificados los sinónimos. [DLE](https://dle.rae.es/criticismo) |
| ES | `criticon` | Quitadas las etiquetas gramatical y coloquial; explicado el uso informal con palabras sencillas. [DLE](https://dle.rae.es/critic%C3%B3n) |
| ES | `critiquizar` | No está activo: se conserva la exclusión editorial previa; el DLE la marca como coloquial y poco usada. [DLE](https://dle.rae.es/critiquizar) |
| ES | `crizneja` | Quitada la etiqueta gramatical y la referencia técnica a la pleita; se conserva el sentido de trenza de pelo o fibras. [DLE](https://dle.rae.es/crizneja) |

Ocho fichas estaban activas en el runtime; `crisuelo` y `critiquizar` ya estaban excluidas editorialmente. No se añadieron exclusiones.

## Lote 484

| Idioma | ID | Decisión |
|---|---|---|
| ES | `croajar` | No está activo: se conserva la exclusión editorial previa por ser poco usada; el DLE lo confirma. [DLE](https://dle.rae.es/croajar) |
| ES | `croar` | Quitadas las etiquetas gramatical y de onomatopeya; explicado directamente el sonido de la rana. [DLE](https://dle.rae.es/croar) |
| ES | `croche` | Quitada la etiqueta gramatical y separados con palabras sencillas los sentidos de ganchillo y boxeo. [DLE](https://dle.rae.es/croch%C3%A9) |
| ES | `crochel` | No está activo: se conserva la exclusión editorial previa por ser una voz desusada. [DLE](https://dle.rae.es/crochel) |
| ES | `crocitar` | Explicado directamente como el sonido del cuervo; sustituidos en la capa editorial los sinónimos poco claros. [DLE](https://dle.rae.es/crocitar) |
| ES | `crocodilo` | No está activo: se conserva la exclusión editorial previa para nombres de animales; el DLE lo registra como variante poco usada de «cocodrilo». [DLE](https://dle.rae.es/crocodilo) |
| ES | `crol` | Se conserva la definición breve ya presente en la capa editorial; se cambia el sinónimo inglés por «estilo libre». [DLE](https://dle.rae.es/crol) |
| ES | `cromlech` | Quitadas las etiquetas gramatical y técnica; explicado como un monumento prehistórico de piedras en círculo u óvalo. [DLE](https://dle.rae.es/cr%C3%B3mlech) |
| ES | `cromolitografia` | Quitada la etiqueta gramatical y separados los sentidos de técnica de impresión e imagen obtenida. [DLE](https://dle.rae.es/cromolitograf%C3%ADa) |
| ES | `cromolitografiar` | Quitada la etiqueta gramatical y explicado el proceso de imprimir varios colores uno tras otro. [DLE](https://dle.rae.es/cromolitografiar) |
| ES | `cromolitografico` | Quitadas las etiquetas gramatical y técnica; explicado como algo relacionado con imprimir imágenes en varios colores. [DLE](https://dle.rae.es/cromolitogr%C3%A1fico) |

Ocho fichas estaban activas en el runtime; `croajar`, `crochel` y `crocodilo` ya estaban excluidas editorialmente. No se añadieron exclusiones.

## Lote 485

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cromosomico` | Quitada la etiqueta gramatical y explicado directamente como algo relacionado con los cromosomas. [DLE](https://dle.rae.es/cromos%C3%B3mico) |
| ES | `cron` | Explicado como un periodo definido por la dirección del campo magnético, con palabras sencillas. La Comisión Internacional de Estratigrafía define «cron» como el intervalo de tiempo de una unidad de polaridad magnética; el IGME documenta el uso español. [ICS](https://stratigraphy.org/guide/magn), [IGME](https://info.igme.es/cartografiadigital/datos/magna50/memorias/MMagna0209.pdf) |
| ES | `cronologico` | Quitada la etiqueta gramatical; explicados con palabras directas el orden de los hechos y su relación con el tiempo. [DLE](https://dle.rae.es/cronol%C3%B3gico) |
| ES | `cronometrar` | Quitada la etiqueta verbal y explicado directamente como medir cuánto dura algo con un cronómetro. [DLE](https://dle.rae.es/cronometrar) |
| ES | `cronometrico` | Quitada la etiqueta gramatical; sustituido «cronometría» por la idea sencilla de medir el tiempo. [DLE](https://dle.rae.es/cronom%C3%A9trico) |
| ES | `croquis` | Quitadas las etiquetas gramaticales y separado en una frase breve el dibujo rápido y sencillo. [DLE](https://dle.rae.es/croquis) |
| ES | `croscitar` | Quitada la etiqueta verbal; explicado directamente como hacer el sonido del cuervo. Se conservan sus variantes documentadas. [DLE](https://dle.rae.es/croscitar) |
| ES | `crotalo` | Quitada la etiqueta gramatical; explicados por separado el instrumento antiguo y la serpiente de cascabel. [DLE](https://dle.rae.es/cr%C3%B3talo) |

Las ocho fichas estaban activas en el runtime. No se añadieron exclusiones.

## Lote 486

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cruciforme` | Quitada la etiqueta gramatical y explicado directamente como algo con forma de cruz. [DLE](https://dle.rae.es/cruciforme) |
| ES | `crudelisimo` | Quitada la etiqueta gramatical y sustituido el superlativo culto por «muy cruel». [DLE](https://dle.rae.es/crudel%C3%ADsimo) |
| ES | `crudeza` | Simplificados los sentidos de falta de cocción o suavidad y de dureza; el ejemplo muestra el uso referido al clima. [DLE](https://dle.rae.es/crudeza) |
| ES | `crudillo` | Explicado como una tela áspera y resistente usada para reforzar ropa; simplificado el ejemplo. [DLE](https://dle.rae.es/crudillo) |
| ES | `cruentar` | No está activo: se excluye porque el DLE marca como desusados sus dos sentidos, «ensangrentar» y «encruelecerse». [DLE](https://dle.rae.es/cruentar) |
| ES | `cruento` | Quitada la etiqueta gramatical y resumido como algo que hace correr sangre o está manchado de sangre. [DLE](https://dle.rae.es/cruento) |
| ES | `crujidero` | Quitada la etiqueta gramatical; explicados el adjetivo y la trenza que se une al látigo. [DLE](https://dle.rae.es/crujidero) |
| ES | `cruorico` | Quitada la etiqueta gramatical y explicado «crúor» como la parte de la sangre que forma un coágulo. [DLE](https://dle.rae.es/cru%C3%B3rico), [crúor](https://dle.rae.es/cr%C3%BAor) |

Siete fichas estaban activas; `cruentar` se excluye con evidencia editorial del DLE.

## Lote 487

| Idioma | ID | Decisión |
|---|---|---|
| ES | `crustula` | Se excluye del runtime: el DLE marca como desusada la voz que significa «corteza» o «costra». [DLE](https://dle.rae.es/cr%C3%BAstula) |
| ES | `cuadranura` | Corregida la acepción según el DLE: grietas que salen del centro del tronco y pueden pudrir el árbol; simplificados el ejemplo y el sinónimo. [DLE](https://dle.rae.es/cuadranura) |
| ES | `cuadrienio` | Quitada la etiqueta gramatical y explicado directamente como un periodo de cuatro años. [DLE](https://dle.rae.es/cuadrienio) |
| ES | `cuadriga` | Sustituida en la capa editorial la definición inglesa; explicados el carro y los cuatro caballos que lo tiran. [DLE](https://dle.rae.es/cuadriga) |
| ES | `cuadriguero` | Quitada la etiqueta gramatical y explicado como quien conduce un carro de cuatro caballos. [DLE](https://dle.rae.es/cuadriguero) |
| ES | `cuadrimestre` | Quitadas las etiquetas gramaticales y explicado como un periodo de cuatro meses. [DLE](https://dle.rae.es/cuadrimestre) |
| ES | `cuadriplicar` | Quitada la etiqueta verbal y explicados en frases breves los sentidos de multiplicar por cuatro y aumentar cuatro veces. [DLE](https://dle.rae.es/cuadriplicar) |
| ES | `cuadrisilabo` | Sustituido el ejemplo incorrecto por «camiseta», palabra que tiene cuatro sílabas. [DLE](https://dle.rae.es/cuadris%C3%ADlabo) |
| ES | `cuadriyugo` | Quitada la etiqueta gramatical y explicado directamente como un carro tirado por cuatro caballos. [DLE](https://dle.rae.es/cuadriyugo) |

Ocho fichas estaban activas al revisar el lote; `crústula` se excluye con evidencia del DLE.

## Lote 488

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuadruplicar` | Quitadas las etiquetas gramaticales y explicado directamente como multiplicar por cuatro o hacerse cuatro veces mayor. [DLE](https://dle.rae.es/cuadruplicar) |
| ES | `cuajado` | Quitada la etiqueta gramatical; simplificados el sentido de espesarse, el uso informal y el plato de carne, fruta o huevo con azúcar. [DLE](https://dle.rae.es/cuajado) |
| ES | `cuajar` | Explicados en dos frases breves los sentidos de espesar, llenar, gustar, salir bien y la parte del estómago. [DLE](https://dle.rae.es/cuajar) |
| ES | `cuajaron` | Sustituida la definición circular por una explicación directa de la porción de sangre u otro líquido espesado. [DLE](https://dle.rae.es/cuajar%C3%B3n) |
| ES | `cuakero` | Se excluye del runtime: el DLE marca esta variante como poco usada y remite a «cuáquero». [DLE](https://dle.rae.es/cu%C3%A1quero) |
| ES | `cualificar` | Explicados sus dos sentidos: describir cualidades y preparar a alguien para un trabajo. [DLE](https://dle.rae.es/cualificar) |
| ES | `cualitativo` | Cambiada la definición circular por una referencia sencilla a las características de algo. [DLE](https://dle.rae.es/cualitativo) |
| ES | `cuantiar` | Sustituidas «cuantía» y «justipreciar» por la idea directa de calcular cantidades, medidas o números. [DLE](https://dle.rae.es/cuantiar) |
| ES | `cuantidad` | Conservada la definición sencilla y añadido que el DLE señala su uso sobre todo en matemáticas. [DLE](https://dle.rae.es/cuantidad) |

Ocho fichas estaban activas al revisar el lote; `cuákero` se excluye con evidencia del DLE. Las fichas de `cualificar`, `cualitativo`, `cuantiar` y `cuantidad` también se actualizaron en la capa editorial `Round 1960` de `js/data.es.4.js`, que sobrescribía la fuente base.

## Lote 489

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuantioso` | Se explica directamente que algo hay en gran cantidad o número; se elimina «excesivo», que ampliaba el sentido del DLE. Se ajustan sinónimo y ejemplo. [DLE](https://dle.rae.es/cuantioso) |
| ES | `cuantitativo` | Sustituida la definición circular por «Que se refiere a la cantidad de algo»; revisados sinónimos y ejemplo. [DLE](https://dle.rae.es/cuantitativo) |
| ES | `cuarcifero` | Reducida la explicación a que contiene cuarzo; simplificados los sinónimos y el ejemplo. [DLE](https://dle.rae.es/cuarc%C3%ADfero) |
| ES | `cuarcita` | Reducida la descripción técnica a una roca formada por cuarzo; ajustados sinónimo y ejemplo. [DLE](https://dle.rae.es/cuarcita) |
| ES | `cuarentavo` | Explicado como cada una de las 40 partes iguales de algo; revisados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cuarentavo) |
| ES | `cuarentenal` | Actualizado al sentido vigente del DLE: relacionado con el número 40. Simplificados el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cuarentenal) |
| ES | `cuarenton` | Explicado directamente el grupo de edad; conservada la nota de uso informal con palabras sencillas. [DLE](https://dle.rae.es/cuarent%C3%B3n) |
| ES | `cuartear` | Explicados en dos frases breves los sentidos de dividir, agrietar y añadir caballos a un carro; renovados sinónimos y ejemplo. [DLE](https://dle.rae.es/cuartear) |

Se revisaron ocho fichas activas. `cuarango` y `cuarenteno` ya constaban como excluidas en `editorial-exclusions-es.json`; no se cuentan como activas. Las correcciones de `cuantioso` y `cuantitativo` están en `Round 1960`; las otras seis fichas se actualizaron también en `Round 1961` de `js/data.es.4.js`. Se corrigió además el bloque posterior `Round 1961 example and synonym repairs`, que restauraba el texto anterior de `cuarentenal` y `cuartear`.

## Lote 490

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuarteta` | Se explica como una estrofa de cuatro versos; se simplifica la explicación de la rima. [DLE](https://dle.rae.es/cuarteta) |
| ES | `cuartilla` | Se conservan sus sentidos de hoja, medida antigua, parte de la pata del caballo, moneda mexicana y uso antiguo por «cuarteta», con frases sencillas. [DLE](https://dle.rae.es/cuartilla) |
| ES | `cuartillo` | Se explican con palabras comunes sus sentidos de medida para granos o líquidos y de moneda. [DLE](https://dle.rae.es/cuartillo) |
| ES | `cuartucho` | Se cambia «voz despectiva» por una explicación directa de su uso; se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/cuartucho) |
| ES | `cuatrero` | Se sustituye «hurta» por «roba» y se cambia «reses» por «vacas» en el ejemplo. [DLE](https://dle.rae.es/cuatrero) |
| ES | `cuatricromia` | Se explica directamente como imprimir imágenes en cuatro colores; se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/cuatricrom%C3%ADa) |
| ES | `cuatriduano` | Se elimina la etiqueta gramatical y el sinónimo poco conocido «cuatridial». [DLE](https://dle.rae.es/cuatriduano) |
| ES | `cuatrienio` | Se explican por separado el período de cuatro años y el aumento de sueldo por antigüedad. [DLE](https://dle.rae.es/cuatrienio) |

Se revisaron ocho fichas activas; no se añadió ninguna exclusión. Las definiciones, sinónimos y ejemplos se actualizaron en js/data.es.js y en las capas que podían sobrescribirlos: js/data.es.2b.js, js/data.es.4.js (Round 1961–1963), scripts/ingest/pipeline/decisions/synonym-corrections-es.json y scripts/ingest/pipeline/decisions/rebase-merge-09fc.json.

## Lote 491

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuatrillizo` | Se explica como una persona o animal nacido junto con otros tres; se revisan sinónimos y ejemplos. [DLE](https://dle.rae.es/cuatrillizo) |
| ES | `cuatrillo` | Nueva exclusión: el DLE marca como poco usado el juego de cartas; la definición activa de herramienta agrícola no tiene una fuente editorial identificada. [DLE](https://dle.rae.es/cuatrillo) |
| ES | `cuatrimestral` | Se expresa directamente la repetición o duración de cuatro meses; se ajustan sinónimos y ejemplo. [DLE](https://dle.rae.es/cuatrimestral) |
| ES | `cuatrimestre` | Se acorta la explicación del periodo y su uso en educación; se alinean sinónimo y ejemplo. [DLE](https://dle.rae.es/cuatrimestre) |
| ES | `cuatrin` | Se conserva que es una moneda antigua española de poco valor y se cambia «circuló» por «se usó». [DLE](https://dle.rae.es/cuatr%C3%ADn) |
| ES | `cuatrisilabo` | Se elimina la etiqueta gramatical y se explica directamente que tiene cuatro sílabas. [DLE](https://dle.rae.es/cuatris%C3%ADlabo) |
| ES | `cuatrodoblar` | Nueva exclusión: el DLE marca este verbo como desusado. [DLE](https://dle.rae.es/cuatrodoblar) |
| ES | `cuatrotanto` | Exclusión editorial ya registrada por uso raro o poco frecuente; se confirma que no está activa. |
| ES | `cuatropea` | Se conserva el sentido de impuesto por vender caballos o mulas; se simplifican el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cuatropea) |
| ES | `cuatropea-livestock-fair-area-1378` | Se revisa por separado el sentido de lugar de feria donde se vende ganado; se cambia «reses» por «ganado». [DLE](https://dle.rae.es/cuatropea) |

Se revisaron siete fichas activas y se añadieron dos exclusiones con motivo y evidencia en editorial-exclusions-es.json. `cuatrotanto` ya estaba excluida por uso raro o poco frecuente. La acepción animal de `cuatropea` también estaba excluida por la política editorial de alcance y figura en el registro anterior; se confirmó que ambas están ausentes del runtime. Las entradas excluidas no se cuentan como activas.

## Lote 492

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cubalibre` | Se ajusta la definición para incluir otros licores además del ron; se mantienen sinónimos y ejemplo claros. [DLE](https://dle.rae.es/cubalibre) |
| ES | `cubanismo` | Se explican sus sentidos con palabras directas; se cambia «expresión» por «palabra cubana» en el ejemplo. [DLE](https://dle.rae.es/cubanismo) |
| ES | `cubata` | Se explica qué bebida es y que en España es una forma informal de llamar al cubalibre. [DLE](https://dle.rae.es/cubata) |
| ES | `cubero` | Se explica qué son las cubas y se cambian sinónimos técnicos por frases directas. [DLE](https://dle.rae.es/cubero) |
| ES | `cubeto` | Se conserva que es un recipiente de madera menor que una cubeta; se aclara el sinónimo. [DLE](https://dle.rae.es/cubeto) |
| ES | `cubico` | Se separan el sentido de forma y los usos matemáticos; se quita el sinónimo idéntico. [DLE](https://dle.rae.es/c%C3%BAbico) |
| ES | `cubijar` | Se reemplaza «variante de cobijar» por una explicación directa y se mantienen refugio y protección. [DLE](https://dle.rae.es/cubijar) |
| ES | `cubil` | Se explican por separado el refugio de los animales y el lugar por donde corre el agua. [DLE](https://dle.rae.es/cubil) |

Se revisaron ocho fichas activas. No se añadieron exclusiones. Se actualizaron las fuentes canónicas y las capas de corrección, ejemplos y rebase que podían prevalecer.

## Lote 493

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cubilar` | Se explican por separado el lugar donde duerme el ganado y la acción de recogerse allí. [DLE](https://dle.rae.es/cubilar) |
| ES | `cubilete` | Se resumen sus usos como molde, vaso para dados, vaso antiguo y recipiente para trucos. [DLE](https://dle.rae.es/cubilete) |
| ES | `cubismo` | Se cambia la explicación de perspectiva y estructuras por una descripción con formas geométricas. [DLE](https://dle.rae.es/cubismo) |
| ES | `cubitera` | Se explican sus usos para hacer o servir hielo y para enfriar botellas. [DLE](https://dle.rae.es/cubitera) |
| ES | `cubre-enchufes` | Se mantiene una definición directa y se quita la mención a niños, según la regla de contenido visible de §2.3. |
| ES | `cubrecama` | Se conserva la definición breve; sinónimos y ejemplo encajan con el uso sobre la cama. [DLE](https://dle.rae.es/cubrecama) |
| ES | `cubrecorse` | Se explica como una prenda antigua que se llevaba sobre el corsé y se revisa el ejemplo. [DLE](https://dle.rae.es/cubrecors%C3%A9) |
| ES | `cubrenuca` | Se explican por separado la pieza de tela y la parte del casco que cubre la nuca. [DLE](https://dle.rae.es/cubrenuca) |

Se revisaron ocho fichas activas. No se añadieron exclusiones.

## Lote 494

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cubrimiento` | Se limita la definición a la acción y al objeto que cubre algo; se ajustan sinónimos y ejemplo. [DLE](https://dle.rae.es/cubrimiento) |
| ES | `cucana` | Se explica directamente el juego del palo enjabonado; se simplifican sinónimo y ejemplo. [DLE](https://dle.rae.es/cuca%C3%B1a) |
| ES | `cuchar` | Se resumen en dos frases la medida o cantidad antigua de grano y el impuesto; se cambia el ejemplo metalingüístico. [DLE](https://dle.rae.es/cuchar) |
| ES | `cucharadita` | Se define con palabras comunes la cantidad que cabe en una cuchara pequeña; se quita la equivalencia no respaldada de cinco mililitros. [DLE](https://dle.rae.es/cucharadita) |
| ES | `cucharal` | Se acorta la descripción de la bolsa y se sustituye «pastoril» por «de piel». [DLE](https://dle.rae.es/cucharal) |
| ES | `cucharear` | Se explican directamente sus dos sentidos con cuchara y se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/cucharear) |
| ES | `cucharero` | Se explican la persona que hace o vende cucharas y la pieza para guardarlas; se revisan sinónimos y ejemplo. [DLE](https://dle.rae.es/cucharero) |
| ES | `cucharetazo` | Se acorta la definición y se cambia el sinónimo circular por «cucharazo»; se renueva el ejemplo. [DLE](https://dle.rae.es/cucharetazo) |

Se revisaron ocho fichas activas. No se añadieron exclusiones. Las fuentes base de `js/data.es.js` y las capas que sobrescribían estas fichas (`js/data.es.2b.js` y `js/data.es.4.js`) quedaron actualizadas.

## Lote 495

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cucharetear` | Se sustituyen la acción de hacer ruido al comer y la definición extensa por los dos sentidos coloquiales del DLE, expresados directamente. [DLE](https://dle.rae.es/cucharetear) |
| ES | `cucharrena` | Se explica la paleta con agujeros y cómo se usa; se conserva que el uso es de Segovia y Soria. [DLE](https://dle.rae.es/cucharrena) |
| ES | `cucharro` | Se explica con palabras comunes la pieza de tabla que se usa en un barco; se ajustan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/cucharro) |
| ES | `cuchichear` | Se acorta la definición y se quita el sinónimo menos claro; se renueva el ejemplo. [DLE](https://dle.rae.es/cuchichear) |
| ES | `cuchicheo` | Se reemplaza la definición circular por una explicación directa; se quitan sinónimos menos claros. [DLE](https://dle.rae.es/cuchicheo) |
| ES | `cuchichi` | Se explica directamente como el canto de la perdiz y se quita un sinónimo repetido. [DLE](https://dle.rae.es/cuchich%C3%AD) |
| ES | `cuchichiar` | Se quita la etiqueta «dicho de» y se explica directamente el canto de la perdiz. [DLE](https://dle.rae.es/cuchichiar) |
| ES | `cuchillada` | Se resumen el golpe, la herida y los sentidos en plural; el ejemplo ahora coincide con el significado. [DLE](https://dle.rae.es/cuchillada) |

Se revisaron ocho fichas activas. No se añadieron exclusiones. Las fuentes base de `js/data.es.js` y la capa editorial `js/data.es.4.js`, que sobrescribía estas fichas, quedaron actualizadas.

## Lote 496

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuchillar` | Se quita la etiqueta gramatical y se explican sus dos sentidos con palabras directas. [DLE](https://dle.rae.es/cuchillar) |
| ES | `cuchillazo` | Se explica el golpe y la herida en dos frases breves; se cambia el ejemplo literario por una situación concreta. [DLE](https://dle.rae.es/cuchillazo) |
| ES | `cuchilleria` | Se explican el trabajo, la tienda y el taller; también se actualiza el rebase que sobrescribía la ficha. [DLE](https://dle.rae.es/cuchiller%C3%ADa) |
| ES | `cuchipanda` | Se quita «jolgorio» y se explica directamente la comida compartida; se conservan sinónimos claros. [DLE](https://dle.rae.es/cuchipanda) |
| ES | `cuchufleta` | Se cambia la definición metalingüística por una explicación directa y se conserva con palabras sencillas su uso informal. [DLE](https://dle.rae.es/cuchufleta) |
| ES | `cudrio` | Se quita «dicho de» y se explica que algo no está curado ni preparado; se actualiza el rebase. [DLE](https://dle.rae.es/cudr%C3%ADo) |
| ES | `cuelebre` | Se sustituye la descripción larga por una explicación breve del dragón de las leyendas de Asturias y León. [DLE](https://dle.rae.es/cu%C3%A9lebre) |
| ES | `cuelgaplatos` | Se precisa que sirve para colgar platos decorativos en una pared; se actualiza el rebase. [DLE](https://dle.rae.es/cuelgaplatos) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones. La ficha ES `cuchipanda` sigue activa; la entrada EN homógrafa está excluida por ser una palabra española, según `editorial-exclusions-en.json`.

Siguiente lote pendiente: ocho fichas activas, aún sin revisar, en el orden del runtime: `diatesico`, `dicroico`, `doctrinador`, `donquijotesco`, `ductivo`, `elefanciaco`, `encatarrado` y `encoladora`.

## Lote 497

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuellicorto` | Se usa una frase directa y se quita un sinónimo que podía significar «pequeño», no necesariamente «corto». [DLE](https://dle.rae.es/cuellicorto) |
| ES | `cuellilargo` | Se explica directamente que tiene el cuello largo y se quita un sinónimo repetido. [DLE](https://dle.rae.es/cuellilargo) |
| ES | `cuelmo` | Se separan sus sentidos y se aclara el uso regional; se quita la etiqueta «acepción antigua», que no aparece en el DLE actual. [DLE](https://dle.rae.es/cuelmo) |
| ES | `cuenca` | Se cambia «cavidad» por «hueco» y se corrige el sinónimo hidrográfico, que no correspondía al sentido del ojo. [DLE](https://dle.rae.es/cuenca) |
| ES | `cuenta-bancaria-conjunta` | Se explica que pertenece a dos o más personas, sin atribuirle permisos de uso que pueden variar. [DLE](https://dle.rae.es/cuenta) |
| ES | `cuenta-bloqueada` | Se quita la suposición de que el bloqueo dure un tiempo determinado; se conserva una explicación breve. [DLE](https://dle.rae.es/cuenta) |
| ES | `cuenta-de-credito` | Se sustituye la frase larga por una explicación breve de cómo permite pedir dinero hasta un límite. [DLE](https://dle.rae.es/cuenta) |
| ES | `cuenta-de-valores` | Se explica directamente para qué sirve y se elimina la palabra innecesaria «especial». [CNMV](https://www.cnmv.es/Portal/Inversor/Glosario?id=0&idlng=1&lang=es&letra=C) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones en este lote. Se comprobó además que `albardero` y `albardonero` están excluidas como entradas independientes por ser nombres de un oficio muy específico: fabricar o vender albardas. El DLE confirma que son sinónimas; ambas están ausentes del runtime. Los motivos y enlaces de evidencia constan en `editorial-exclusions-es.json`.

## Lote 498

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuenta-multidivisa` | Se acorta la definición y se explica que permite tener dinero en varias monedas. [Banco de España](https://clientebancario.bde.es/pcb/es/blog/que-es-una-cuenta-multidivisa-y-para-que-sirve.html) |
| ES | `cuenta-nomina` | Se conserva que sirve para recibir el sueldo y se quita la promesa variable de cobrar menos comisiones. [Banco de España](https://clientebancario.bde.es/pcb/es/blog/el-banco-quiere-tu-nomina-.html) |
| ES | `cuenta-remunerada` | Se explica directamente que paga intereses por los ahorros. [Banco de España](https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/cuentasdepositos/cuentascorriente/guia-textual/remuneracion/Tipo_de_interes.html) |
| ES | `cuenta-verificada` | Se explica qué confirma la aplicación y se expresa la marca de verificación con palabras directas. |
| ES | `cuentacuentos` | Se conserva la definición breve de la persona que cuenta historias; se cambia el sinónimo por una frase más sencilla. [DLE](https://dle.rae.es/cuentacuentos) |
| ES | `cuentadante` | Se cambia la explicación administrativa larga por una frase directa sobre el dinero que la persona manejó. [DLE](https://dle.rae.es/cuentadante) |
| ES | `cuentagotas` | Se acorta la descripción del utensilio y se explica la locución «con cuentagotas» en una frase breve. [DLE](https://dle.rae.es/cuentagotas) |
| ES | `cuentahilos` | Se sustituye «lupa de gran aumento» por una explicación directa de su uso. [DLE](https://dle.rae.es/cuentah%C3%ADlos) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones.

## Lote 499

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuentakilometros` | Se define directamente como el aparato que indica los kilómetros recorridos; se conserva el sentido activo del runtime. [DLE](https://dle.rae.es/cuentakil%C3%B3metros) |
| ES | `cuentapasos` | Se explican en frases breves el conteo de pasos y la posible estimación de la distancia. [DLE](https://dle.rae.es/cuentapasos) |
| ES | `cuentarrevoluciones` | Se explica con palabras comunes cuántas vueltas da el motor por minuto. [DLE](https://dle.rae.es/cuentarrevoluciones) |
| ES | `cuentero` | Se corrige el ejemplo, que correspondía a quien narra cuentos y no al sentido activo de quien cuenta chismes o mentiras. [DLE](https://dle.rae.es/cuentero) |
| ES | `cuentistica` | Se separan el género de los cuentos y el arte de escribirlos o contarlos. [DLE](https://dle.rae.es/cuent%C3%ADstico) |
| ES | `cuentistico` | Se cambia «perteneciente o relativo» por una explicación directa. [DLE](https://dle.rae.es/cuent%C3%ADstico) |
| ES | `cuenton` | Se marca con palabras sencillas que es un uso informal y se ajusta el ejemplo al sentido activo. [DLE](https://dle.rae.es/cuent%C3%B3n), [cuentista](https://dle.rae.es/cuentista) |
| ES | `cuerdo` | Se conserva la definición breve y se sustituye «mentalmente sano» por una expresión más conocida. [DLE](https://dle.rae.es/cuerdo) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones. Para poder regenerar el diccionario, se retiraron dos adiciones de sinónimos ligadas a una entrada EN ya excluida editorialmente; se conserva su exclusión documentada y la ficha no aparece como activa.

## Lote 500

| Idioma | ID | Decisión |
|---|---|---|
| ES | `cuesco` | Se explican directamente sus dos sentidos activos y se conserva la marca de habla informal para el uso vulgar. [DLE](https://dle.rae.es/cuesco) |
| ES | `cuesquiza` | Se reemplaza la definición circular por una explicación directa de los golpes y se ajusta el ejemplo al sentido activo. |
| ES | `prejudicial` | Se explica qué debe hacer el tribunal antes de decidir el caso principal; se actualizan el sinónimo y los ejemplos para que concuerden. [DLE](https://dle.rae.es/cuestion) |
| ES | `cuestor` | Se resume su función romana con palabras comunes y se alinea el ejemplo con la administración del dinero público. [DLE](https://dle.rae.es/cuestor) |
| ES | `cuestura` | Se define directamente como el cargo de cuestor en Roma y se retira una paráfrasis poco clara. [DLE](https://dle.rae.es/cuestura) |
| ES | `cueto` | Se conservan los dos sentidos activos con frases breves y se hace coincidir el sinónimo con el ejemplo. [DLE](https://dle.rae.es/cueto) |
| ES | `cuevano` | Se separan en frases cortas los dos tipos de cesto y se explican sus usos. [DLE](https://dle.rae.es/cu%C3%A9vano) |
| ES | `cuevudo` | Se expresa directamente el sentido y se conserva que es un uso chileno. [DLE](https://dle.rae.es/cuevudo) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones.

## Lote 501

| Idioma | ID | Decisión |
|---|---|---|
| ES | `decemnovenal` | Se reemplaza la definición que repetía la palabra por una explicación del ciclo lunar de diecinueve años; se conserva que es una palabra antigua. [DLE](https://dle.rae.es/ciclo) |
| ES | `dejativo` | Se explica con palabras comunes y se conserva que hoy se usa poco. [DLE](https://dle.rae.es/dejativo) |
| ES | `demografo` | Se simplifica la explicación del oficio y se conservan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/dem%C3%B3grafo) |
| ES | `desambientado` | Se cambia «ambiente donde suele estar» por «ambiente habitual» y se alinea con el sinónimo y el ejemplo. [DLE](https://dle.rae.es/desambientado) |
| ES | `descuitado` | Se sustituye «pesadumbre ni cuidados» por «tranquilo y sin preocupaciones». [DLE](https://dle.rae.es/descuitado) |
| ES | `desgalichado` | Se explican con palabras comunes los sentidos de desaliñado y desgarbado; se conserva que es un uso informal. [DLE](https://dle.rae.es/desgalichado) |
| ES | `desmanotado` | Se sustituye «apocado, pusilánime» por una explicación sencilla y se conserva el uso coloquial. [DLE](https://dle.rae.es/desmanotado) |
| ES | `despendedor` | Se reemplazan «malbaratar» y «hacienda» por palabras comunes y se conserva que hoy casi no se usa. [DLE](https://dle.rae.es/despendedor) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones.

## Lote 502

| Idioma | ID | Decisión |
|---|---|---|
| ES | `deverbativo` | Se explica que algo se forma a partir de un verbo y se aclara el uso de la palabra como nombre de ese tipo de formación. [DLE](https://dle.rae.es/deverbativo) |
| ES | `diablesco` | Se sustituye «perteneciente» por una explicación directa: relacionado con el diablo o parecido a él. [DLE](https://dle.rae.es/diablesco) |
| ES | `diafasico` | Se explica la variación según la situación y se simplifican el sinónimo y los ejemplos. [DLE](https://dle.rae.es/diaf%C3%A1sico) |
| ES | `dialipetalo` | Se reemplazan «dicho de» y «pétalos libres» por una explicación directa y un ejemplo con una rosa. [DLE](https://dle.rae.es/dialip%C3%A9talo) |
| ES | `dialisepalo` | Se explica qué son los sépalos y se ajusta el ejemplo al sentido botánico activo. [DLE](https://dle.rae.es/dialis%C3%A9palo) |
| ES | `dialitico` | Se conserva la relación con la diálisis y se aclara que es un tratamiento para limpiar la sangre. [DLE](https://dle.rae.es/dial%C3%ADtico) |
| ES | `diamagnetico` | Se explica directamente qué le ocurre al material cuando se acerca un imán. [DLE](https://dle.rae.es/diamagn%C3%A9tico) |
| ES | `diapreado` | Se sustituye la etiqueta heráldica por una explicación concreta aplicada a un escudo. [DLE](https://dle.rae.es/diapreado) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones.

## Lote 503

| Idioma | ID | Decisión |
|---|---|---|
| ES | `diatesico` | Se sustituye «predisposición» por «tendencia» y se ajustan el ejemplo y el sinónimo al sentido médico activo. [DLE](https://dle.rae.es/di%C3%A1tesis) |
| ES | `dicroico` | Se explica el cambio de color al mirar el material desde ángulos distintos y se retira un sinónimo impreciso. [DLE](https://dle.rae.es/dicro%C3%ADsmo) |
| ES | `doctrinador` | Se aclara que «doctrina» es un conjunto de ideas y se explica directamente el uso para una persona. [DLE](https://dle.rae.es/doctrinador) |
| ES | `donquijotesco` | Se añade el contexto mínimo para entender la referencia a Don Quijote y se sustituye el sinónimo de la misma raíz. [DLE](https://dle.rae.es/quijotesco) |
| ES | `ductivo` | Se conserva la definición breve y el sinónimo exacto «conducente»; se ajusta el ejemplo para que resulte más claro. [DLE](https://dle.rae.es/ductivo) |
| ES | `elefanciaco` | Se sustituye «elefancía» por «elefantiasis» y se explica brevemente la enfermedad. [DLE](https://dle.rae.es/elefantiasis) |
| ES | `encatarrado` | Se mantiene la explicación sencilla y se indica que la palabra está en desuso. [DLE](https://dle.rae.es/encatarrado) |
| ES | `encoladora` | Se cambia «cola o adhesivo» por «pegamento» y se conserva el uso de la máquina en la industria textil. [DLE](https://dle.rae.es/encolador) |

Se revisaron ocho fichas activas en español. No se añadieron exclusiones.

## Lote 504

| Idioma | ID | Decisión |
|---|---|---|
| ES | `entrepretado` | Se explica directamente la herida del caballo y se mantienen sus dos ubicaciones posibles. [DLE](https://dle.rae.es/entrepretado) |
| ES | `ergonomo` | Se explica el trabajo de la persona sin depender de la palabra técnica «ergonomía»; se alinean sinónimo y ejemplo. [DLE](https://dle.rae.es/erg%C3%B3nomo), [ergonomía](https://dle.rae.es/ergonom%C3%ADa) |
| ES | `escamon` | Se sustituye «se escama» por una explicación directa y se expresa el uso coloquial con palabras comunes. [DLE](https://dle.rae.es/escam%C3%B3n) |
| ES | `esclavon` | Se cambia «dominio absoluto» por «control total» y se alinea el ejemplo con el sentido activo. [DLE](https://dle.rae.es/esclav%C3%B3n) |
| ES | `estereotipador` | Se explica directamente la idea que la persona atribuye a un grupo y se alinean el sinónimo y el ejemplo. [DLE](https://dle.rae.es/estereotipador) |
| ES | `estevado` | Se retiran «Dicho de» y la referencia a la esteva; se describe la postura con palabras comunes. [DLE](https://dle.rae.es/estevado) |
| ES | `estucador` | Se explica el oficio sin exigir conocer la palabra «estuco» y se actualizan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/estucador), [estuco](https://dle.rae.es/estuco) |
| ES | `farfallon` | Se reemplazan «farfullero» y la etiqueta «U. t. c. s.»; se conserva que es un uso informal. [DLE](https://dle.rae.es/farfall%C3%B3n), [farfullar](https://dle.rae.es/farfullar) |

Las ocho fichas estaban activas en el runtime. Se revisaron definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 505

| Idioma | ID | Decisión |
|---|---|---|
| ES | `farfullero` | Se sustituye «atropelladamente» por una frase directa y se conserva el uso informal con palabras sencillas. [DLE](https://dle.rae.es/farfullero), [farfullar](https://dle.rae.es/farfullar) |
| ES | `fatamorgana` | Se explica la imagen del espejismo y se conserva que la palabra se usa poco. [DLE](https://dle.rae.es/fatamorgana) |
| ES | `faulkneriano` | Se aclara la referencia a William Faulkner y se explica el sentido relativo al estilo de sus novelas. [DLE](https://dle.rae.es/faulkneriano) |
| ES | `fibroplasia` | Se explica la formación del tejido con fibras y se mantiene el ejemplo de reparación de una herida. [DLE](https://dle.rae.es/fibroplasia) |
| ES | `fideero` | Se cambia «fabrica» por «hace» y se alinea el ejemplo con la venta de fideos. [DLE](https://dle.rae.es/fideero) |
| ES | `figonero` | Se explica qué hace en un local de comidas y se evita repetir «figón». [DLE](https://dle.rae.es/figonero), [figón](https://dle.rae.es/fig%C3%B3n) |
| ES | `figurero` | Se reemplazan «gestos afectados» y los sinónimos poco claros; se conserva el uso informal. [DLE](https://dle.rae.es/figurero), [figurería](https://dle.rae.es/figurer%C3%ADa) |
| ES | `fijon` | Se revisa de nuevo la ficha del lote 323: se expresa directamente que nota detalles y se conservan la región y el uso informal. [DLE](https://dle.rae.es/fij%C3%B3n) |

Las ocho fichas estaban activas en el runtime. Se revisaron definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 506

| Idioma | ID | Decisión |
|---|---|---|
| ES | `filautero` | Se define directamente el egoísmo y se conserva que la palabra se usa poco. [DLE](https://dle.rae.es/filautero) |
| ES | `fotofobo` | Se explica la molestia ante la luz sin usar «fotofobia»; se alinea el ejemplo. [DLE](https://dle.rae.es/fot%C3%B3fobo), [fotofobia](https://dle.rae.es/fotofobia) |
| ES | `francote` | Se quita «Dicho de una persona» y se expresa el trato abierto y sincero con palabras sencillas. [DLE](https://dle.rae.es/francote) |
| ES | `fundillon` | Se conserva el uso de Nicaragua y se cambia «prominentes» por «grandes». [DLE](https://dle.rae.es/fundill%C3%B3n) |
| ES | `galamero` | Se explica directamente que le gustan los dulces y se conserva que se usa poco. [DLE](https://dle.rae.es/galamero) |
| ES | `girostatico` | Se explica el aparato con palabras comunes, sin depender de «giróstato». [DLE](https://dle.rae.es/girost%C3%A1tico), [giróstato](https://dle.rae.es/gir%C3%B3stato) |
| ES | `hidromecanico` | Se conserva la definición directa y se comprueba que ejemplo y sinónimo la expresan. [DLE](https://dle.rae.es/hidromec%C3%A1nico) |
| ES | `hipotactico` | Se explica la dependencia entre oraciones con palabras sencillas y se alinea el ejemplo. [DLE](https://dle.rae.es/hipot%C3%A1ctico), [hipotaxis](https://dle.rae.es/hipotaxis) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas editorialmente. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 507

| Idioma | ID | Decisión |
|---|---|---|
| ES | `hipotaxis` | Se quitan la abreviatura y el tecnicismo; la definición y el ejemplo explican directamente la relación entre oraciones. [DLE](https://dle.rae.es/hipotaxis) |
| ES | `hipoteca` | Se explica el préstamo y el uso de la casa como respaldo; se retira «hipotecario» como sinónimo poco claro. [DLE](https://dle.rae.es/hipoteca) |
| ES | `hipoteca-a-tipo-fijo` | Se explica que los intereses no cambian y que la cuota suele mantenerse igual. [Banco de España](https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Hipoteca_a_tipo_2ada24e53ab1d51.html) |
| ES | `hipoteca-a-tipo-variable` | Se explica que los intereses pueden cambiar y que la cuota puede subir o bajar; se corrige el ejemplo para que no atribuya el cambio a toda la hipoteca. [Banco de España](https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Hipoteca_a_tipo_2ada24e53ab1d51.html) |
| ES | `hipoteca-inversa` | Se sustituyen las condiciones legales extensas por una explicación de quién recibe el préstamo y puede seguir viviendo en la casa. [Banco de España](https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/hipotecasespecia/Hipoteca_inversa.html) |
| ES | `hipotecar` | Se explica directamente cómo se usa una casa para pedir dinero y se alinea el ejemplo con el sinónimo. [DLE](https://dle.rae.es/hipotecar) |
| ES | `hipotecario` | Se define el adjetivo con el ejemplo de un préstamo y una casa como respaldo. [DLE](https://dle.rae.es/hipotecario) |
| ES | `hipotenso` | Se explica la presión baja con palabras comunes y se alinea el ejemplo con el sinónimo. [DLE](https://dle.rae.es/hipotenso) |

Las ocho fichas estaban activas y no constaban como excluidas editorialmente. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 508

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round3006-hipoteca-loan` | Se explica el préstamo con palabras comunes, se cambia el sinónimo técnico y se alinea el ejemplo. [DLE](https://dle.rae.es/hipoteca) |
| ES | `round3006-hipotecario-secured` | Se cambia la fórmula pasiva por una explicación directa de la casa como respaldo y se alinea el ejemplo. [DLE](https://dle.rae.es/hipotecario) |
| ES | `round3006-hipotenso-person` | Se explica la presión baja sin «arterial» y se conserva el sentido de persona y su ejemplo médico. [DLE](https://dle.rae.es/hipotenso) |

Las tres fichas estaban activas en el runtime. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 509

| Idioma | ID | Decisión |
|---|---|---|
| ES | `hipotenusa` | Se explica por su posición frente al ángulo de 90 grados y se comprueba que el ejemplo aclara el mismo rasgo. [DLE](https://dle.rae.es/hipotenusa) |
| ES | `hipotermia` | Se describe directamente la temperatura corporal baja y se conserva la urgencia solo en el ejemplo de hipotermia grave. [DLE](https://dle.rae.es/hipotermia) |
| ES | `hipotermico` | Se mantiene el sentido de una persona con temperatura corporal baja, separado del nombre de la afección. [DLE](https://dle.rae.es/hipot%C3%A9rmico), [MedlinePlus](https://medlineplus.gov/spanish/ency/article/000038.htm) |
| ES | `hipotesis` | Se cambia la explicación metalingüística por una idea posible que se comprueba con datos. [DLE](https://dle.rae.es/hip%C3%B3tesis) |
| ES | `hipotiroideo` | Se explica el sentido referido a una persona con una tiroides poco activa. [DLE](https://dle.rae.es/hipotiroideo) |
| ES | `round3007-hipotiroideo-adjective` | Se conserva por separado el uso adjetivo y se explica con palabras comunes. [DLE](https://dle.rae.es/hipotiroideo) |
| ES | `hipotiroidismo` | Se explica qué produce la tiroides y se mantiene separado del adjetivo y de la persona afectada. [DLE](https://dle.rae.es/hipotiroidismo) |
| ES | `hipotonia` | Se explica el tono muscular bajo con la frase común «más flojos de lo normal». [DLE](https://dle.rae.es/hipoton%C3%ADa) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 510

| Idioma | ID | Decisión |
|---|---|---|
| ES | `hipotonico` | Se explica el tono muscular con «músculos flojos» y se alinean el sinónimo y el ejemplo. [DLE](https://dle.rae.es/hipoton%C3%ADa) |
| ES | `hipovitaminosis` | Se cambian «organismo» y «deficiencia» por «cuerpo» y «falta», más comunes. [DLE](https://dle.rae.es/hipovitaminosis) |
| ES | `hipoxia` | Se expresa la falta de oxígeno con palabras comunes y se conserva el ejemplo causal. [DLE](https://dle.rae.es/hipoxia) |
| ES | `hirsuto` | Se quita «abundante», que no corresponde a este sentido, y se explica el pelo duro y desordenado. [DLE](https://dle.rae.es/hirsuto) |
| ES | `hispanico` | Se explica Hispania como el antiguo nombre romano de la península ibérica. [DLE](https://dle.rae.es/hisp%C3%A1nico) |
| ES | `hispanidad` | Se conserva la explicación directa de los pueblos y las culturas que comparten la lengua española. [DLE](https://dle.rae.es/hispanidad) |
| ES | `hispanohablante` | Se conserva «Que habla español», una definición directa y breve; el ejemplo y los sinónimos se refieren a personas que hablan español. [DLE](https://dle.rae.es/hispanohablante) |
| ES | `histamina` | Se divide la explicación en dos frases breves para conservar su función en las alergias y como mensajera en el cerebro. [DLE](https://dle.rae.es/histamina), [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/NBK27927/) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 511

| Idioma | ID | Decisión |
|---|---|---|
| ES | `histocompatibilidad` | Se explica la compatibilidad de tejidos por lo que permite en un trasplante y se alinea el ejemplo. [DLE](https://dle.rae.es/histocompatibilidad) |
| ES | `histograma` | Se conserva la explicación breve del gráfico y se comprueba que el ejemplo muestra cómo se usa. [DLE](https://dle.rae.es/histograma) |
| ES | `histologia` | Se conserva la definición breve del estudio de los tejidos y su ejemplo. [DLE](https://dle.rae.es/histolog%C3%ADa) |
| ES | `histologico` | Se elimina la repetición de «histología» y se usa «estudio de los tejidos»; se alinea el ejemplo. [DLE](https://dle.rae.es/histol%C3%B3gico) |
| ES | `histona` | Se sustituye «proteína», demasiado general, por una frase que describe su relación con el ADN. [DLE](https://dle.rae.es/histona) |
| ES | `histoquimica` | Se acorta la definición a un estudio de las sustancias químicas de los tejidos y se alinea el ejemplo. [DLE](https://dle.rae.es/histoqu%C3%ADmico) |
| ES | `historia-clinica-electronica` | Se conserva el tipo de registro y se quitan detalles sobre datos y privacidad que no hacen falta para explicar el término. [Ministerio de Sanidad](https://www.sanidad.gob.es/areas/saludDigital/historiaClinicaSNS/tratDatos.htm) |
| ES | `historial-crediticio` | Se explica como registro de créditos y pagos, sin limitarlo solo a préstamos. [Banco de España](https://clientebancario.bde.es/pcb/es/blog/que-pasa-cuando-pides-un-prestamo.html) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 512

| Idioma | ID | Decisión |
|---|---|---|
| ES | `historial-de-navegacion` | Se conserva la definición como lista de páginas visitadas y se comprueba su uso al borrar datos del navegador. [Ayuda de Firefox](https://support.mozilla.org/es/kb/limpiar-el-historial-de-navegacion-busquedas-y-des) |
| ES | `historial-medico` | Se conserva la lista breve de datos de salud y tratamientos anteriores. [MedlinePlus](https://medlineplus.gov/personalhealthrecords.html) |
| ES | `historiar` | Se cambia la explicación abstracta por la acción directa de contar la historia de alguien o algo. [DLE](https://dle.rae.es/historiar) |
| ES | `historicidad` | Se explica directamente que algo haya ocurrido de verdad, en lugar de usar «cualidad de». [DLE](https://dle.rae.es/historicidad) |
| ES | `historicismo` | Se conserva la explicación sencilla de las ideas y los hechos según su época. [DLE](https://dle.rae.es/historicismo) |
| ES | `historieta` | Se conserva la explicación breve del relato con dibujos, acorde con el ejemplo y el sinónimo. [DLE](https://dle.rae.es/historieta) |
| ES | `historiografia` | Se explica con palabras comunes como estudio de cómo se cuenta y se escribe la historia. [DLE](https://dle.rae.es/historiograf%C3%ADa) |
| ES | `histrion` | Se cambia la referencia a comedias y tragedias por «actor de teatro» y se conserva el contexto de la antigua Roma. [DLE](https://dle.rae.es/histri%C3%B3n) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 513

| Idioma | ID | Decisión |
|---|---|---|
| ES | `histrionico` | Se cambia «expresa sus ideas» por una descripción breve del habla o la actuación exagerada; se ajustan los ejemplos. [DLE: histrión](https://dle.rae.es/histri%C3%B3n), [histrionismo](https://dle.rae.es/histrionismo) |
| ES | `hitleriano` | Se conserva la definición directa de relación con Hitler y el régimen nazi; sinónimo y ejemplo mantienen ese sentido. [DLE](https://dle.rae.es/hitleriano) |
| ES | `hocicada` | Se limita la definición al golpe que un animal da con el hocico, de acuerdo con el ejemplo y el sentido del DLE. [DLE](https://dle.rae.es/hocicada) |
| ES | `hocicon` | Se conserva la explicación breve del animal con el hocico grande o saliente; ejemplo y sinónimo coinciden. [DLE](https://dle.rae.es/hocic%C3%B3n) |
| ES | `hogaza` | Se cambia «normalmente redondo» por un dato de tamaño respaldado por el DLE; se sustituye el sinónimo redundante «hogaza de pan» por «pan grande». [DLE](https://dle.rae.es/hogaza) |
| ES | `hojalateria` | Se conserva la definición directa del taller y se comprueba su ajuste con el ejemplo y el sinónimo. [DLE](https://dle.rae.es/hojalater%C3%ADa) |
| ES | `hojaldrado` | Se explica la masa por sus capas finas y se comprueba que el sinónimo y el ejemplo mantienen el sentido de hojaldre. [DLE: hojaldrado](https://dle.rae.es/hojaldrado), [hojaldre](https://dle.rae.es/hojaldre) |
| ES | `hojaldrar` | Se acorta la explicación a la preparación de una masa con capas finas; el sinónimo y el ejemplo siguen ese uso. [DLE](https://dle.rae.es/hojaldrar), [hojaldre](https://dle.rae.es/hojaldre) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 514

| Idioma | ID | Decisión |
|---|---|---|
| ES | `hojarasca` | Se conserva la definición concreta y el sinónimo «hojas caídas»; se retira «frasca», voz desusada según el DLE. [DLE: hojarasca](https://dle.rae.es/hojarasca), [frasca](https://dle.rae.es/frasca) |
| ES | `hojear` | Se conserva la explicación de pasar páginas sin leer con detalle; el ejemplo de consultar un catálogo coincide con ese uso. [DLE](https://dle.rae.es/hojear) |
| ES | `holgado` | Se conserva el sentido de estar sin ocupación con una explicación directa y ejemplos sobre tareas pendientes. [DLE](https://dle.rae.es/holgado) |
| ES | `holgar` | Se conserva «descansar después de un esfuerzo», respaldado por el DLE; «reposar» y el ejemplo mantienen el sentido. [DLE](https://dle.rae.es/holgar) |
| ES | `holgazaneria` | Se conserva la explicación sencilla de la falta de ganas de trabajar; el sinónimo y el ejemplo encajan. [DLE](https://dle.rae.es/holgazaner%C3%ADa) |
| ES | `holgura` | Se conserva la explicación del espacio que permite que algo quepa o se mueva; coincide con el ejemplo. [DLE](https://dle.rae.es/holgura) |
| ES | `holismo` | Se conserva la idea del conjunto como algo que supera a sus partes, expresada con palabras comunes; el ejemplo la aplica a una persona. [DLE](https://dle.rae.es/holismo) |
| ES | `holistico` | Se conserva la explicación directa de considerar algo como un conjunto y se comprueba el ejemplo de análisis del problema. [DLE](https://dle.rae.es/hol%C3%ADstico) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 515

| Idioma | ID | Decisión |
|---|---|---|
| ES | `hollar` | Se conserva la explicación directa de pisar y dejar una huella; ejemplo y sinónimo son coherentes. [DLE](https://dle.rae.es/hollar) |
| ES | `hollejo` | Se conserva la explicación breve de la piel fina de algunos frutos y el ejemplo de la uva. [DLE](https://dle.rae.es/hollejo) |
| ES | `holoceno` | Se conserva la descripción de la época geológica actual posterior a la última glaciación. [DLE](https://dle.rae.es/holoceno) |
| ES | `hombrear` | Se conserva la definición del joven que quiere parecer adulto; se cambia «presumir» por «querer parecer adulto» para que el sinónimo y su ejemplo expresen el mismo sentido. [DLE](https://dle.rae.es/hombrear) |
| ES | `homerico` | Se conserva la explicación directa sobre Homero y sus poemas; el ejemplo y el sinónimo se refieren a sus obras. [DLE](https://dle.rae.es/hom%C3%A9rico) |
| ES | `homilia` | Se conserva la explicación sencilla de una charla religiosa y se ajustan los ejemplos para que suenen naturales. [DLE](https://dle.rae.es/homil%C3%ADa) |
| ES | `homogeneizar` | Se conserva la explicación precisa de uniformar la composición de una mezcla, respaldada por el ejemplo del laboratorio. [DLE](https://dle.rae.es/homogeneizar) |
| ES | `homogeneo` | Se conserva la explicación breve de las características iguales o parecidas; el sinónimo y el ejemplo mantienen el sentido. [DLE](https://dle.rae.es/homog%C3%A9neo) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 516

| Idioma | ID | Decisión |
|---|---|---|
| ES | `hondonada` | Se conserva la explicación concreta de una zona baja del terreno; el ejemplo y el sinónimo coinciden. [DLE](https://dle.rae.es/hondonada) |
| ES | `hondura` | Se conserva la explicación de la profundidad de un hueco y el ejemplo del pozo. [DLE](https://dle.rae.es/hondura) |
| ES | `honorabilidad` | Se conserva la explicación directa de una persona honrada y respetada; el sinónimo y el ejemplo se ajustan al sentido. [DLE](https://dle.rae.es/honorabilidad) |
| ES | `honorifico` | Se conserva la explicación de algo que reconoce un mérito o muestra respeto; el ejemplo usa un título. [DLE](https://dle.rae.es/honor%C3%ADfico) |
| ES | `horadable` | Se conserva la explicación de algo que puede atravesarse haciendo un agujero; el sinónimo es equivalente. [DLE](https://dle.rae.es/horadable) |
| ES | `horadar` | Se conserva la explicación breve de agujerear algo de lado a lado; el ejemplo y el sinónimo coinciden. [DLE](https://dle.rae.es/horadar) |
| ES | `horma` | Se conserva la explicación del molde para dar forma a un zapato; el ejemplo muestra su uso dentro del calzado. [DLE](https://dle.rae.es/horma) |
| ES | `hornillo` | Se sustituye la lista de combustibles por la función directa del utensilio: cocinar o calentar alimentos; se mantiene el ejemplo de acampada. [DLE](https://dle.rae.es/hornillo) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 517

| Idioma | ID | Decisión |
|---|---|---|
| ES | `apalancar` | Se explican sus sentidos con frases directas y se alinea el ejemplo con el uso de una palanca. [DLE](https://dle.rae.es/apalancar) |
| ES | `arrequive` | Se cambia «labor o guarnición» por una explicación directa; se distinguen los usos en plural. [DLE](https://dle.rae.es/arrequive) |
| ES | `brujulear` | Se reemplaza la etiqueta metalingüística por una explicación breve; se conserva el uso nicaragüense. [DLE](https://dle.rae.es/brujulear) |
| ES | `cacareador` | Se explica directamente el sonido y el uso referido a una persona; se alinea el ejemplo. [DLE](https://dle.rae.es/cacareador) |
| ES | `cacareo` | Se explica el sonido de las gallinas y el uso de presumir sin «en sentido coloquial». [DLE](https://dle.rae.es/cacareo) |
| ES | `callejuela` | Se simplifica el sentido figurado y se alinea el ejemplo con «evasiva». [DLE](https://dle.rae.es/callejuela) |
| ES | `culear` | Se explican el movimiento, el uso referido a vehículos y el sentido sexual regional; se aclaran países y registro. [DLE](https://dle.rae.es/culear) |
| ES | `cultureta` | Se acorta la definición, se identifica el uso español y despectivo, y se distinguen persona y actividad. [DLE](https://dle.rae.es/cultureta) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 518

| Idioma | ID | Decisión |
|---|---|---|
| ES | `angaripola` | Se cambia «guardapiés» por «faldas» y se explica el sentido plural con palabras comunes. [DLE](https://dle.rae.es/angaripola) |
| ES | `antanazo` | Se conserva «hace mucho tiempo» y se elimina una acepción histórica no respaldada por el DLE consultado. [DLE](https://dle.rae.es/anta%C3%B1azo) |
| ES | `apalear` | Se resumen sus sentidos y se sustituye el ejemplo mezclado por uno sobre sacudir una alfombra. [DLE](https://dle.rae.es/apalear) |
| ES | `apitonar` | Se acortan los sentidos y se explica el uso antiguo de «enfadarse» con palabras directas. [DLE](https://dle.rae.es/apitonar) |
| ES | `aporrar` | Se cambia la marca metalingüística por la explicación directa de quedarse sin poder responder. [DLE](https://dle.rae.es/aporrar) |
| ES | `archi` | Se explica el prefijo con ejemplos y se sustituyen un sinónimo y un ejemplo ajenos a su sentido. [DLE](https://dle.rae.es/archi-) |
| ES | `armatoste` | Se simplifican sus cuatro sentidos y se cambia «mamotreto» por sinónimos más claros. [DLE](https://dle.rae.es/armatoste) |
| ES | `arrimar` | Se explican los sentidos comunes con palabras directas; se retira «contribuir o trabajar», no respaldado por el DLE, y se alinea el ejemplo. [DLE](https://dle.rae.es/arrimar) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 519

| Idioma | ID | Decisión |
|---|---|---|
| ES | `asentaderas` | Se elimina «coloquial y plural» como etiqueta y se explica la parte del cuerpo con una frase directa. [DLE](https://dle.rae.es/asentaderas) |
| ES | `aserrador` | Se aclaran la persona, la máquina y el taller; se retiran abreviaturas y una marca de uso incorrecta. [DLE](https://dle.rae.es/aserrador) |
| ES | `atrapar` | Se acortan los sentidos y se conserva el ejemplo de detener a quien huye. [DLE](https://dle.rae.es/atrapar) |
| ES | `aturar` | Se explican sus usos antiguos, regionales y coloquiales con palabras directas; se alinea el ejemplo con «detener». [DLE](https://dle.rae.es/aturar) |
| ES | `aventar` | Se simplifican los sentidos y se cambia «ablentar» por una frase clara para el ejemplo del grano. [DLE](https://dle.rae.es/aventar) |
| ES | `calenda` | Se explica la lectura religiosa y se acortan los sentidos plurales; el ejemplo aclara «calendas griegas». [DLE](https://dle.rae.es/calenda) |
| ES | `calentito` | Se sustituye «diminutivo de caliente» por su sentido de algo recién hecho o sucedido y se corrige la capa editorial. [DLE](https://dle.rae.es/calentito) |
| ES | `calentura` | Se simplifican los sentidos y se conserva la indicación de uso coloquial y regional. [DLE](https://dle.rae.es/calentura) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 520

| Idioma | ID | Decisión |
|---|---|---|
| ES | `campaneo` | Se separan el toque de campanas, el giro irregular de un proyectil y el balanceo del cuerpo; se mejora el ejemplo de los dos primeros sentidos. [DLE](https://dle.rae.es/campaneo), [campanear](https://dle.rae.es/campanear) |
| ES | `campanillo` | Se explica directamente el cencerro y se conserva el uso de Álava con una frase clara. [DLE](https://dle.rae.es/campanillo) |
| ES | `capotear` | Se separa el uso con la capa de los sentidos figurados; se aclaran estos últimos con palabras directas. [DLE](https://dle.rae.es/capotear), [capear](https://dle.rae.es/capear) |
| ES | `cascajo` | Se ordenan los sentidos de piedras y objetos rotos, mezcla navideña, mueble viejo, vasija y moneda; se alinea el ejemplo del sinónimo. [DLE](https://dle.rae.es/cascajo), [vellón](https://dle.rae.es/vell%C3%B3n) |
| ES | `cascaruleta` | Se simplifican los sentidos de trigo y ruido de dientes; se corrige el ejemplo para que describa el golpe en la barbilla que produce el ruido. [DLE](https://dle.rae.es/cascaruleta) |
| ES | `cenizo` | Se separan los sentidos de color, planta, hongo y mala suerte; el ejemplo y su sinónimo se centran en la persona con mala suerte. [DLE](https://dle.rae.es/cenizo) |
| ES | `chafallar` | Se retira la etiqueta metalingüística «coloquial» y se explica directamente el sentido; se alinea el sinónimo del ejemplo con el texto. [DLE](https://dle.rae.es/chafallar) |
| ES | `chafalmejas` | Se corrige la definición errónea de ave en la fuente base y se conserva el sentido coloquial de pintor o pintora con poca habilidad. [DLE](https://dle.rae.es/chafalmejas) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 521

| Idioma | ID | Decisión |
|---|---|---|
| ES | `champurrar` | Se explica directamente la mezcla de licores y se conserva la indicación de uso habitual con palabras sencillas. [DLE](https://dle.rae.es/champurrar) |
| ES | `coladera-lenient-school-or-exam-student-slang` | Se aclara el uso estudiantil referido a un centro o examen donde aprobar es fácil. [DLE](https://dle.rae.es/coladera), [coladero](https://dle.rae.es/coladero) |
| ES | `cona` | Se define la burla directamente y se conserva la información sencilla sobre su registro coloquial y malsonante. [DLE](https://dle.rae.es/co%C3%B1a) |
| ES | `cona-annoying-thing` | Se explica directamente el sentido de cosa molesta y se indica que es malsonante. [DLE](https://dle.rae.es/co%C3%B1a) |
| ES | `correntio-light-and-unrestrained` | Se reemplaza la etiqueta «coloquial» por una frase directa sobre moverse o actuar con soltura. [DLE](https://dle.rae.es/corrent%C3%ADo) |
| ES | `cotilleria` | Se explica la conversación sobre la vida ajena y se expresa su uso habitual sin una etiqueta metalingüística. [DLE](https://dle.rae.es/cotiller%C3%ADa), [cotilleo](https://dle.rae.es/cotilleo) |
| ES | `cunear` | Se separan en frases breves el sentido de mecer a alguien y el movimiento de lado a lado. [DLE](https://dle.rae.es/cunear) |
| ES | `cutrez` | Se eliminan la repetición y dos sinónimos cuyas fichas están excluidas; se mantienen en lenguaje sencillo los sentidos de mala calidad y tacañería. [DLE](https://dle.rae.es/cutrez), [cutre](https://dle.rae.es/cutre) |

Las ocho fichas estaban activas en el runtime y no constaban como exclusiones editoriales. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones; para «cutrez» se retiraron de la lista dos variantes cuyas fichas ya estaban excluidas editorialmente.

## Lote 522

| Idioma | ID | Decisión |
|---|---|---|
| ES | `chapar` | Se reemplazan etiquetas por sentidos directos; se conservan el uso de España y el sentido antiguo con palabras sencillas. El ejemplo y su sinónimo pasan a la situación común de estudiar para un examen. [DLE](https://dle.rae.es/chapar) |
| ES | `chaveta` | Se simplifican la pieza técnica y los sentidos informales; se quita la etiqueta «coloquial» del sinónimo. [DLE](https://dle.rae.es/chaveta) |
| ES | `chicharra` | Se acortan los sentidos de cigarra, timbre, juguete y persona habladora; se expresa el uso andaluz con palabras sencillas. [DLE](https://dle.rae.es/chicharra) |
| ES | `chiflar` | Se explican directamente el silbido, la burla y los usos informales de gustar, beber y perder el juicio. [DLE](https://dle.rae.es/chiflar) |
| ES | `chirlar` | Se cambia «germanía» por una explicación clara de esa jerga y se reemplaza «parlotear» por frases conocidas en sinónimo y ejemplo. [DLE](https://dle.rae.es/chirlar) |
| ES | `chuleria` | Se simplifican la arrogancia y la gracia al hablar o moverse; se conserva el sentido de algo bonito o con estilo en España. [DLE](https://dle.rae.es/chuler%C3%ADa), [chulo](https://dle.rae.es/chulo) |
| ES | `culebron` | Se cambian «lacrimógena» y «solapado» por palabras conocidas; se explica el herpes zóster como enfermedad con ampollas dolorosas. [DLE](https://dle.rae.es/culebr%C3%B3n), [Ministerio de Sanidad](https://www.sanidad.gob.es/areas/promocionPrevencion/vacunaciones/enfermedades/ciudadanos/zoster.htm) |
| ES | `danzante` | Se elimina «sustantivo común en cuanto al género» y se separan con frases sencillas el baile, la habilidad y los sentidos informales. [DLE](https://dle.rae.es/danzante) |

Las ocho fichas se seleccionaron por estar activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 523

| Idioma | ID | Decisión |
|---|---|---|
| ES | `danzar` | Se explican con frases directas el baile, el movimiento rápido y el uso de meterse en asuntos ajenos. Se simplifican los sinónimos y se conserva el ejemplo de baile. [DLE](https://dle.rae.es/danzar) |
| ES | `derreniego` | Se sustituye la definición circular por una maldición dicha con enfado; el ejemplo usa el sinónimo sencillo «maldición». [DLE](https://dle.rae.es/derreniego), [reniego](https://dle.rae.es/reniego) |
| ES | `desaborido` | Se explican directamente los sentidos de falta de sabor o sustancia y el uso para una persona; se cambia «insípido» por «sin sabor». [DLE](https://dle.rae.es/desaborido) |
| ES | `desagarrar` | Se cambia la etiqueta gramatical por una explicación directa de soltar algo sujeto; se acortan el ejemplo y su sinónimo. [DLE](https://dle.rae.es/desagarrar) |
| ES | `desaguar` | Se reúnen en dos frases sencillas los sentidos de quitar agua, gastar, desembocar, orinar y evacuar; se ajusta el ejemplo al sentido del río. [DLE](https://dle.rae.es/desaguar) |
| ES | `desaguisado` | Se explican el daño, la ofensa y el desorden con palabras comunes; se conserva el sentido antiguo de «atrevido» con una marca sencilla. [DLE](https://dle.rae.es/desaguisado) |
| ES | `desalforjar` | Se simplifican los sentidos de sacar o quitar alforjas y aflojarse la ropa; «caballería» pasa a «animal». [DLE](https://dle.rae.es/desalforjar) |
| ES | `desasnar` | Se reemplaza la etiqueta gramatical por una explicación directa de enseñar a alguien; se usa «enseñar» como sinónimo en el ejemplo. [DLE](https://dle.rae.es/desasnar) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 524

| Idioma | ID | Decisión |
|---|---|---|
| ES | `desbautizarse` | Se explica directamente como enfadarse mucho o perder la paciencia; se conserva el ejemplo de la espera y se cambia el sinónimo por una frase clara. [DLE](https://dle.rae.es/desbautizarse) |
| ES | `descacharrar` | Se cambia la etiqueta gramatical por estropear o romper; se conserva el sentido de perjudicar y el ejemplo de la radio. [DLE](https://dle.rae.es/descacharrar) |
| ES | `descarnar` | Se explican con palabras comunes los sentidos de quitar carne, adelgazar, quitar partes y gastar dinero por alguien; el ejemplo usa «quitar la carne». [DLE](https://dle.rae.es/descarnar) |
| ES | `descocarse` | Se cambia «desparpajo y descaro» por actuar con libertad y sin vergüenza; se mantiene la situación de la fiesta. [DLE](https://dle.rae.es/descocarse) |
| ES | `descuajaringar` | Se explica directamente desunir, descomponer o desconcertar; se conserva el sentido informal de sentir el cuerpo flojo por cansancio. [DLE](https://dle.rae.es/descuajaringar) |
| ES | `desempedrar` | Se sustituye «empedrado» por «calle pavimentada» y se explican con frases comunes los usos de correrla o pasear por ella. [DLE](https://dle.rae.es/desempedrar) |
| ES | `desencapotar` | Se resumen con palabras comunes los sentidos del capote, revelar algo, el caballo, el cielo y dejar de estar enojado. [DLE](https://dle.rae.es/desencapotar) |
| ES | `desenzarzar` | Se explica directamente sacar algo de las zarzas y separar o calmar a quienes discuten; se ajusta el ejemplo al sinónimo «separar». [DLE](https://dle.rae.es/desenzarzar) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 525

| Idioma | ID | Decisión |
|---|---|---|
| ES | `deslenguar` | Se distinguen el sentido de cortar la lengua y el de hablar sin freno o insultar; el ejemplo usa la conversación. [DLE](https://dle.rae.es/deslenguar) |
| ES | `desollado` | Se explica el sentido activo de «descarado» y se indica que es antiguo. El sentido del registro base, «acción de desollar», no se presenta como activo. [DLE](https://dle.rae.es/desollado) |
| ES | `despelotarse-2` | Se explica directamente perder el orden o la formalidad y se mantiene separada esta acepción por su ID. [DLE](https://dle.rae.es/despelotarse) |
| ES | `despendolarse` | Se conserva el uso de España y se explica con palabras sencillas perder el control y faltar al respeto. [DLE](https://dle.rae.es/despendolarse) |
| ES | `despepitar` | Se simplifica la corrección activa: contar algo que se estaba callando. El registro base dice «quitar semillas», pero la corrección lo sustituye en runtime; no se registra como exclusión sin evidencia editorial. [DLE](https://dle.rae.es/despepitar) |
| ES | `despepitar-2` | Se cambia la etiqueta por gritar o hablar muy fuerte con enfado; el ejemplo conserva el contexto del árbitro. [DLE](https://dle.rae.es/despepitar) |
| ES | `despepitar-3` | Se explica actuar sin pensar en lo que puede pasar; se conserva el ejemplo de responder sin escuchar. [DLE](https://dle.rae.es/despepitar) |
| ES | `despepitar-4` | Se cambia «sentir gran afición» por «gustarle mucho» y se usa un ejemplo de comida. [DLE](https://dle.rae.es/despepitar) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones. En «desollado» y «despepitar», se conservaron los sentidos distintos del registro base porque una capa editorial aporta el sentido activo; no se presentaron como activos ni se declararon excluidos sin decisión documentada.

## Lote 526

| Idioma | ID | Decisión |
|---|---|---|
| ES | `dominguero` | Se reducen las explicaciones metalingüísticas y se conservan los sentidos de domingo o festivo, salida recreativa y conducción poco frecuente con poca experiencia. El ejemplo mantiene el uso adjetivo. [DLE](https://dle.rae.es/dominguero) |
| ES | `galeno` | Se define directamente como médico y se conserva con palabras sencillas la nota de uso informal o humorístico; el ejemplo queda en una consulta concreta. [DLE](https://dle.rae.es/galeno) |
| ES | `hacer-el-paripe` | Se explica como darse importancia o intentar impresionar; se sustituye el ejemplo vacío por una situación que ilustra la expresión y su sinónimo. [DLE](https://dle.rae.es/parip%C3%A9) |
| ES | `jorobeta` | Se cambia la etiqueta por una explicación directa de la espalda curvada y se conserva una nota breve de uso informal; se ajusta el ejemplo al significado. [DLE](https://dle.rae.es/jorobeta) |
| ES | `lagarta` | Se mantiene la acepción insultante y se explica de forma directa; se retira «ramera» por ser menos común y se adapta el ejemplo al tono ofensivo. [DLE](https://dle.rae.es/lagarto) |
| ES | `maldita` | Se reemplaza la explicación gramatical por una descripción breve de sus usos como adjetivo y como nombre de la lengua humana; se simplifican los sinónimos. [DLE](https://dle.rae.es/maldito) |
| ES | `mandilon` | Se explica directamente la burla dirigida a un hombre que obedece a su pareja; se conservan los sinónimos y el ejemplo. [DLE](https://dle.rae.es/mandil%C3%B3n) |
| ES | `manipuleo` | Se explica como manejo de algo, a menudo con las manos; se retira la etiqueta de uso porque no aclara el significado. [DLE](https://dle.rae.es/manipuleo) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 527

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round2355-enhebrar-figurative` | Se explica directamente como contar muchas cosas seguidas y sin orden; se reemplaza «retahíla» y se ajusta el ejemplo a esa idea. [DLE](https://dle.rae.es/enhebrar) |
| ES | `round2377-enrollar-persuade` | Se elimina «en uso coloquial» y se explica directamente convencer; el ejemplo aclara quién convence y para qué. [DLE](https://dle.rae.es/enrollar) |
| ES | `round2377-enrollar-delight` | Se quita la etiqueta de registro y se expresa el sentido como gustar mucho o entusiasmar; se conserva el ejemplo de la película. [DLE](https://dle.rae.es/enrollar) |
| ES | `round2377-enrollar-absorb` | Se sustituye «dejarse absorber» por concentrarse tanto que se pierde de vista lo demás; se conserva el contexto de la novela. [DLE](https://dle.rae.es/enrollar) |
| ES | `round2377-enrollar-social` | Se reemplaza la explicación con etiqueta por «llevarse bien con otras personas»; se conserva el ejemplo de los compañeros. [DLE](https://dle.rae.es/enrollar) |
| ES | `round2377-enrollar-romance` | Se explican con palabras comunes el inicio y la posible brevedad de una relación de pareja o sexual; se conserva el contexto de la fiesta. [DLE](https://dle.rae.es/enrollar) |
| ES | `round2388-ente-eccentric-person` | Se explica directamente el sentido de persona ridícula o extravagante; se cambia «sujeto» por «persona» en los sinónimos. [DLE](https://dle.rae.es/ente) |
| ES | `round2406-entretela-secrets` | Se mantiene la nota de uso en plural y se explica «lo oculto» con palabras comunes; se reemplaza «entresijos» por «asuntos ocultos». [DLE](https://dle.rae.es/entretela) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 528

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round2410-entrujar-pocket` | Se explica directamente como guardar dinero en el bolsillo; se conserva el ejemplo del vendedor y se simplifica el sinónimo. [DLE](https://dle.rae.es/entrujar) |
| ES | `round2412-envarar-pronominal` | Se elimina «en uso pronominal» y se explica directamente el sentido de volverse arrogante; se ajusta el ejemplo al éxito laboral. [DLE](https://dle.rae.es/envarar) |
| ES | `round2413-envedijarse-fight` | Se explica directamente el inicio de una pelea y se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/envedijarse) |
| ES | `round2418-enzainarse-traitor` | Se sustituye la etiqueta de uso por una explicación directa de ser poco leal o fiable; se conserva la situación de traicionar un acuerdo. [DLE](https://dle.rae.es/enzainarse) |
| ES | `round2419-enzurronar-enclose` | Se explica directamente meter o encerrar algo dentro de otra cosa; se simplifican el ejemplo y su sinónimo también en la capa editorial que los sobrescribe. [DLE](https://dle.rae.es/enzurronar) |
| ES | `round2452-escaquear-evade-duty` | Se explica directamente evitar una obligación o tarea; se simplifica el ejemplo en la capa editorial de ejemplos que prevalece en runtime. [DLE](https://dle.rae.es/escaquear) |
| ES | `round2452-escaqueo-shirk` | Se explica la acción con palabras comunes y se cambia el ejemplo metalingüístico por una queja concreta; se simplifica también la capa editorial de ejemplos. [DLE](https://dle.rae.es/escaqueo) |
| ES | `round2495-espantajo-person` | Se explica directamente el sentido de persona de aspecto raro y ridículo; se conserva que se usa como insulto. [DLE](https://dle.rae.es/espantajo) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 529

| Idioma | ID | Decisión |
|---|---|---|
| ES | `mondrigo` | Se quita la etiqueta «coloquial» y se define directamente como persona muy mala o despreciable; se cambian «vil» e «inútil» por palabras comunes en el ejemplo y el sinónimo. [Diccionario de americanismos](https://www.asale.org/damer/m%C3%B3ndrigo) |
| ES | `naranjo` | Se quita «en uso coloquial» y se explica directamente el sentido de hombre tosco o con poca educación; se ajusta el ejemplo al uso de persona. [DLE](https://dle.rae.es/naranjo) |
| ES | `rular` | Se elimina una marca de uso que no aclara el sentido «rodar»; el ejemplo muestra una pelota que se mueve. [DLE](https://dle.rae.es/rular) |
| ES | `zullarse` | Se cambia una explicación técnica por «hacer sus necesidades» y se conserva la forma informal mediante un ejemplo sencillo. [DLE](https://dle.rae.es/zullarse) |
| ES | `tangar` | Se quitan las etiquetas «coloquial» y «pronominal»; se explican con palabras comunes los dos sentidos activos y se conserva el ejemplo de engaño. [DLE](https://dle.rae.es/tangar) |
| ES | `mocarra` | Se elimina la fórmula gramatical «com. coloq.» y se explica directamente que es un muchacho que se mete en asuntos de adultos; se reemplaza el ejemplo metalingüístico. |
| ES | `mocarro` | Se cambia la abreviatura «coloq.» por una explicación directa del moco que cuelga de la nariz; se sustituye el ejemplo metalingüístico. [DLE](https://dle.rae.es/mocarro) |
| ES | `renidura` | Se sustituye «regañina o reprensión» por la palabra común «regaño» y se ajusta el ejemplo a una situación concreta. [DLE](https://dle.rae.es/re%C3%B1idura) |

Las ocho fichas estaban activas en el runtime antes de la edición y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 530

| Idioma | ID | Decisión |
|---|---|---|
| ES | `talego` | Se explican directamente el saco y los sentidos de persona ancha, cárcel y billete antiguo; se conserva el ejemplo concreto del saco. [DLE](https://dle.rae.es/talego) |
| ES | `sacamantecas` | Se describe directamente al criminal y lo que hace; el ejemplo conserva el contexto de la leyenda. [DLE](https://dle.rae.es/sacamantecas) |
| ES | `tabanazo` | Se explica como bofetada o golpe con la mano abierta; se conserva un ejemplo de golpe. [DLE](https://dle.rae.es/tabanazo) |
| ES | `modernez` | Se cambia la explicación abstracta por dos frases directas: algo parece demasiado moderno y se dice para criticarlo. [DLE](https://dle.rae.es/modernez) |
| ES | `trola` | Se define directamente como mentira o engaño; se mantienen solo sinónimos directos y comunes. [DLE](https://dle.rae.es/trola) |
| ES | `ricacho` | Se explica directamente como persona rica y se conserva la nota de desprecio con palabras sencillas. [DLE](https://dle.rae.es/ricacho) |
| ES | `zamborondon` | Se cambia la explicación de registro por una descripción directa de algo grueso y poco cuidado. [DLE](https://dle.rae.es/zamborond%C3%B3n) |
| ES | `tramoyon` | Se explica directamente como una persona que engaña con historias falsas; se conserva un ejemplo concreto. [DLE](https://dle.rae.es/tramoy%C3%B3n) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 531

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round2612-facha-ridiculous` | Se quita la etiqueta de registro y se explica directamente el sentido de persona o cosa ridícula; se conservan un sinónimo claro y el ejemplo del disfraz. [DLE](https://dle.rae.es/facha) |
| ES | `round2612-facha-political` | Se explica directamente el insulto político sin «reaccionario»; se mantiene la referencia a ideas fascistas y contrarias a muchos cambios. [DLE](https://dle.rae.es/facha) |
| ES | `round2612-fachenda-person` | Se sustituye «en lenguaje coloquial» por una explicación directa del hombre presumido; se conserva un solo sinónimo común. [DLE](https://dle.rae.es/fachenda) |
| ES | `round2615-factotum-meddler` | Se explica la intromisión y el ofrecimiento de ayuda no solicitado; se ajusta el ejemplo a esa idea. [DLE](https://dle.rae.es/fact%C3%B3tum) |
| ES | `round2631-fantasioso-boastful` | Se quita la etiqueta «en algunos usos coloquiales» y se explica directamente que presume de sí mismo; se revisa el ejemplo y se cambian sinónimos difíciles. [DLE](https://dle.rae.es/fantasioso) |
| ES | `round2634-faraute-meddlesome` | Se explica directamente que la persona se mete en asuntos ajenos y quiere mandar; se conserva en una frase sencilla que es una palabra antigua e informal. [DLE](https://dle.rae.es/faraute) |
| ES | `round2663-fiambre-cadaver` | Se reduce la definición a una frase común y se conserva que es una palabra informal; se retiran sinónimos vagos. [DLE](https://dle.rae.es/fiambre) |
| ES | `round2668-fiero-ugly` | Se retira la etiqueta de uso que no aparece en este sentido del DLE; se explica directamente «feo» y se ajusta el ejemplo a ese sentido. [DLE](https://dle.rae.es/fiero) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 532

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round3129-inflar-beat` | Se quita la etiqueta y se explica directamente golpear a alguien varias veces; se conservan los ejemplos de la amenaza y de pegar. [DLE](https://dle.rae.es/inflar) |
| ES | `round3133-infumable-poor-quality` | Se elimina «coloquial» y se define con palabras comunes; se sustituyen dos sinónimos menos claros y se adapta su ejemplo. [DLE](https://dle.rae.es/infumable) |
| ES | `round3289-lagarton-prostitute` | Se corrige el lema a `lagartona`, forma femenina que corresponde a este sentido; se mantiene de manera sencilla que se usa como insulto y se retira «ramera». [DLE](https://dle.rae.es/lagart%C3%B3n) |
| ES | `round3338-lesear-bother` | Se reemplaza la etiqueta general por el uso de Chile y se explica con palabras comunes hacer cosas para divertirse o molestar. [DLE](https://dle.rae.es/lesear), [Diccionario de americanismos](https://www.asale.org/damer/lesear) |
| ES | `round3436-malasombra-clumsy` | Se quita la etiqueta y se explica directamente el sentido de persona torpe; se retira un sinónimo menos común. [DLE](https://dle.rae.es/malasombra) |
| ES | `round3489-mariposon-euphemism` | Se cambia «eufemismo» por una explicación directa y se avisa con palabras sencillas que puede resultar ofensivo; se reescriben los ejemplos. [DLE](https://dle.rae.es/maripos%C3%B3n) |
| ES | `round3520-mayusculo-intensifier` | Se elimina la etiqueta «en uso coloquial» y se explica directamente que algo es muy grande. [DLE](https://dle.rae.es/may%C3%BAsculo) |
| ES | `round3520-maza-person` | Se retira la etiqueta y se resume el sentido de persona pesada y molesta al hablar y tratar con otros. [DLE](https://dle.rae.es/maza) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 533

| Idioma | ID | Decisión |
|---|---|---|
| ES | `round3520-mazacote-person` | Se quita «en uso coloquial» y se define directamente como persona molesta y pesada; se conserva una nota de uso informal. [DLE](https://dle.rae.es/mazacote) |
| ES | `round3522-meado-urine` | Se explica la cantidad de orina con palabras comunes y se señala que «meado» es vulgar; se ajustan sinónimos y se cambia el ejemplo de laboratorio por uno corriente. [DLE](https://dle.rae.es/meado) |
| ES | `mocho-4` | Se corrige el lema a `mocha`, la forma femenina que el DLE usa con el sentido de «cabeza»; se mantiene la nota de uso informal y se retira «testa». [DLE](https://dle.rae.es/mocho) |
| ES | `monis-2` | Se simplifica la definición de dinero, se conserva que es un uso informal y que suele aparecer en plural; se retira un sinónimo que solo repite una variante. [DLE](https://dle.rae.es/moni) |
| ES | `regodeo-2` | Se explica directamente como diversión o fiesta; se quita la etiqueta y se cambia «jolgorio» por «fiesta». [DLE](https://dle.rae.es/regodeo) |
| ES | `sabroso-5` | Se cambia «ligeramente salado» por «un poco salado» y se conserva una nota sencilla sobre el uso informal; se ajusta el sinónimo y el ejemplo. [DLE](https://dle.rae.es/sabroso) |
| ES | `sacacuartos-2` | Se explica directamente que la persona se aprovecha de otros para sacarles dinero; se conserva una nota sencilla de uso informal y se mantiene el ejemplo de engaño. [DLE](https://dle.rae.es/sacacuartos) |
| ES | `revolcar-have-sex-colloquial` | Se sustituye «mantener relaciones sexuales» por «tener sexo» y se conserva el uso informal; se reescriben los ejemplos con la misma situación. [DLE](https://dle.rae.es/revolcar) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 534

| Idioma | ID | Decisión |
|---|---|---|
| ES | `revolcar-fail-a-student-colloquial` | Se explica directamente el sentido de suspender a alguien en un examen y se conserva la nota de uso informal; se mantienen los ejemplos equivalentes. [Cambridge](https://dictionary.cambridge.org/dictionary/spanish-english/revolcar), [Diccionario del argot](https://moodle2.units.it/pluginfile.php/578198/mod_resource/content/1/Diccionario%20del%20argot%20-%20Delfin%20Carbonell%20Basset.pdf) |
| ES | `traspintar-turn-out-opposite-to-expectation` | Se explica directamente que algo sale al revés de lo esperado; se ajusta el sinónimo a su forma pronominal y se conserva el ejemplo de la negociación. [DLE](https://dle.rae.es/traspintar) |
| ES | `trapicheo-shady-scheming` | Se sustituye «maniobras» y «poco legal» por palabras más comunes; se conserva que el trato puede ser ilegal y el ejemplo entre vendedores. [DLE](https://dle.rae.es/trapicheo), [DLE, trapichear](https://dle.rae.es/trapichear) |
| ES | `sotana-beating` | Se define directamente como paliza y se cambia «tunda» por el sinónimo más común «paliza»; se mantiene el ejemplo deportivo. [DLE](https://dle.rae.es/sotana) |
| ES | `trasto-mischievous-person-or-child` | Se quita la mención innecesaria a la edad y se explica directamente que es una persona revoltosa y traviesa; se rehace el ejemplo sin cambiar la situación. [DLE](https://dle.rae.es/trasto) |
| ES | `solfa-colloquial-scolding` | Se define directamente como un regaño fuerte; se conserva el registro informal y se adapta el ejemplo al sinónimo. La acepción de reprimenda aparece en el argot local de Pradejón; también se documenta «poner en solfa» con el sentido de regañar. [Ayuntamiento de Pradejón](https://pradejon.es/argot-pradejonero), [Diccionario del argot](https://moodle2.units.it/pluginfile.php/578198/mod_resource/content/1/Diccionario%20del%20argot%20-%20Delfin%20Carbonell%20Basset.pdf) |
| ES | `teca-discoteca-acortamiento` | Se cambia la explicación metalingüística por «discoteca» y se conserva una nota sencilla sobre el uso informal. [Diccionario del argot](https://moodle2.units.it/pluginfile.php/578198/mod_resource/content/1/Diccionario%20del%20argot%20-%20Delfin%20Carbonell%20Basset.pdf) |
| ES | `zullarse-pass-gas` | Se reemplaza la explicación técnica por «soltar gases»; se conserva el uso informal y se cambia el ejemplo por una situación corriente sin mencionar menores. [DLE](https://dle.rae.es/zullarse) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 535

| Idioma | ID | Decisión |
|---|---|---|
| ES | `tremolina-noisy-commotion` | Se quita «en uso coloquial» y se explica directamente el alboroto de voces; se conservan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/tremolina) |
| ES | `zamborondon-clumsy-person` | Se quita «en uso coloquial» y se explica directamente que la persona es torpe; se conservan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/zamborotudo) |

Las dos fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 536

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abalanzar` | Se explica directamente el sentido pronominal y se conserva el sentido transitivo poco usado con una nota sencilla; se corrigen el ejemplo y su sinónimo. [DLE](https://dle.rae.es/abalanzar) |
| ES | `acuchillar` | Se resumen los sentidos con verbos comunes y se marca como antiguo el uso referido a prendas; el ejemplo muestra el trabajo en madera. [DLE](https://dle.rae.es/acuchillar) |
| ES | `adulterar` | Se simplifican los sentidos de cambiar una sustancia y alterar algo; se explica con palabras claras el sentido desusado sobre relaciones fuera del matrimonio. Se ajustan los sinónimos y el ejemplo. [DLE](https://dle.rae.es/adulterar) |
| ES | `adusto` | Se quita la etiqueta gramatical y se explican con palabras comunes los sentidos aplicados a personas y cosas; se simplifican los sinónimos. [DLE](https://dle.rae.es/adusto) |
| ES | `afanar` | Se eliminan las etiquetas gramaticales y se definen directamente los dos sentidos de esfuerzo y trabajo; el ejemplo refleja el uso pronominal más habitual. [DLE](https://dle.rae.es/afanar) |
| ES | `afincar` | Se sustituyen las etiquetas gramaticales por los sentidos directos; se conserva como antiguo el sentido de insistir con empeño y se simplifican el sinónimo y el ejemplo. [DLE](https://dle.rae.es/afincar), [DLE, ahincar](https://dle.rae.es/ahincar) |
| ES | `agobiar` | Se resumen los sentidos principales con verbos comunes y se conserva, como poco frecuente, el sentido de doblar el cuerpo. [DLE](https://dle.rae.es/agobiar) |
| ES | `ajetrear` | Se explican directamente los sentidos transitivo y pronominal; se cambia el ejemplo por una situación corriente sin mencionar menores. [DLE](https://dle.rae.es/ajetrear) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 537

| Idioma | ID | Decisión |
|---|---|---|
| ES | `algarabia` | Se quita la etiqueta gramatical y se explica directamente el griterío; se conserva como poco usado el sentido de «lengua árabe». [DLE](https://dle.rae.es/algarab%C3%ADa) |
| ES | `anublar` | Se explican directamente los sentidos del cielo y las plantas; los otros dos se marcan con una nota sencilla sobre su uso antiguo. [DLE](https://dle.rae.es/anublar) |
| ES | `aojar` | Se sustituyen las etiquetas de uso por una nota sencilla; se explican el daño con la mirada, el sentido antiguo de mirar y la acción de ahuyentar animales. [DLE](https://dle.rae.es/aojar), [DLE, ojear](https://dle.rae.es/ojear) |
| ES | `aparroquiado` | Se elimina la explicación gramatical y se expresa con palabras comunes el sentido referido a negocios; el Tesoro histórico documenta ese uso. [DLE](https://dle.rae.es/aparroquiado), [Tesoro histórico, aparroquiar](https://temporalweb.asale.org/tdhle/aparroquiar) |
| ES | `apodar` | Se explican directamente los sentidos de poner o recibir un apodo; se conservan con una nota sencilla los sentidos antiguos. [DLE](https://dle.rae.es/apodar) |
| ES | `apoderar` | Se sustituyen las etiquetas gramaticales por explicaciones directas de dar poder y tomar algo bajo el propio control. [DLE](https://dle.rae.es/apoderar) |
| ES | `apolillar` | Se quita «dicho de la polilla» y la etiqueta pronominal; se eligen verbos comunes y se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/apolillar) |
| ES | `arrugar` | Se explica directamente el sentido físico y el de echarse atrás por miedo; se corrige el ejemplo para que «fruncir» encaje en la misma situación. [DLE](https://dle.rae.es/arrugar) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 538

| Idioma | ID | Decisión |
|---|---|---|
| ES | `abonare` | Se elimina la explicación gramatical y se define el documento por el pago y su fecha; se conserva «pagaré» como sinónimo. [DLE](https://dle.rae.es/abonar%C3%A9) |
| ES | `abortivo` | Se quitan las etiquetas gramaticales y se explican directamente sus dos sentidos; se cambia el ejemplo clínico por uno claro. [DLE](https://dle.rae.es/abortivo) |
| ES | `adjetivo` | Se sustituye «califica al sustantivo» por una explicación cotidiana y se cambia el sinónimo gramatical por una frase clara. [DLE](https://dle.rae.es/adjetivo) |
| ES | `adosar` | Se elimina la etiqueta gramatical y se explica directamente que algo queda pegado o apoyado junto a otra cosa; se rehace el ejemplo. [DLE](https://dle.rae.es/adosar) |
| ES | `adquirente` | Se quitan las etiquetas gramaticales y la jerga legal; se define a la persona que compra o recibe un bien o derecho. [DLE](https://dle.rae.es/adquirente) |
| ES | `adquisitivo` | Se explica directamente su relación con las compras y se aclara «poder adquisitivo»; se ajusta el sinónimo del ejemplo. [DLE](https://dle.rae.es/adquisitivo) |
| ES | `adscribir` | Se quita la etiqueta gramatical y se explican por separado la inclusión en un grupo y la atribución de una causa o autor. [DLE](https://dle.rae.es/adscribir) |
| ES | `aduanero` | Se explican directamente el trabajo de revisión fronteriza y la persona que lo realiza; se simplifican sinónimos y ejemplo en la capa que sobrescribía la ficha. [DLE](https://dle.rae.es/aduanero) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 539

| Idioma | ID | Decisión |
|---|---|---|
| ES | `adormilarse` | Se explica directamente como quedarse medio dormido; se conserva un ejemplo cotidiano. [DLE](https://dle.rae.es/adormilarse) |
| ES | `aducir` | Se cambia la etiqueta verbal por la acción de presentar razones o pruebas; se ajusta el ejemplo. [DLE](https://dle.rae.es/aducir) |
| ES | `aductor` | Se explica el movimiento hacia el centro del cuerpo y se conserva el sentido del músculo. [DLE](https://dle.rae.es/aductor), [DLE, aducción](https://dle.rae.es/aducci%C3%B3n) |
| ES | `aduenarse` | Se explican por separado quedarse con algo y el sentido de una emoción que domina. [DLE](https://dle.rae.es/adue%C3%B1arse) |
| ES | `adular` | Se explica directamente el elogio interesado y se conserva que puede ser excesivo. [DLE](https://dle.rae.es/adular) |
| ES | `adverbial` | Se sustituye la explicación gramatical por lo que indica; se rehace el ejemplo para mostrarlo. [DLE](https://dle.rae.es/adverbial) |
| ES | `adverso` | Se eliminan las etiquetas de categoría y se conservan los sentidos desfavorable y de oposición. [DLE](https://dle.rae.es/adverso) |
| ES | `adyuvante` | Se explican directamente la ayuda general y el uso médico; se mantiene el ejemplo de tratamiento. [DLE](https://dle.rae.es/adyuvante) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 540

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aerofagia` | Se explica el exceso de aire en el estómago y se conserva la referencia a sus molestias. [DLE](https://dle.rae.es/aerofagia) |
| ES | `aerografo` | Se elimina la etiqueta técnica y se explica cómo la herramienta rocía pintura. [DLE](https://dle.rae.es/aer%C3%B3grafo) |
| ES | `aeronautico` | Se sustituye la etiqueta adjetiva por una referencia directa a los aviones y al transporte por aire. [DLE](https://dle.rae.es/aeron%C3%A1utico) |
| ES | `aerotaxi` | Se explica que es un avión pequeño que se alquila para un viaje fuera de horario regular. [DLE](https://dle.rae.es/aerotaxi) |
| ES | `aerotransportar` | Se cambia la etiqueta verbal por «llevar en avión» y se rehace el ejemplo. [DLE](https://dle.rae.es/aerotransportar) |
| ES | `afabilidad` | Se define como trato amable y se cambia el ejemplo por una situación cotidiana. [DLE](https://dle.rae.es/afabilidad) |
| ES | `afamar` | Se explica directamente que algo o alguien se vuelve famoso; se ajusta el ejemplo. [DLE](https://dle.rae.es/afamar) |
| ES | `afanado` | Se sustituye la etiqueta adjetiva y «afán» por expresiones comunes; se mantienen sus dos sentidos. [DLE](https://dle.rae.es/afanado) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 541

| Idioma | ID | Decisión |
|---|---|---|
| ES | `afanoso` | Se distinguen el trabajo que requiere esfuerzo y la persona que trabaja con empeño. [DLE](https://dle.rae.es/afanoso) |
| ES | `afear` | Se explican directamente sus sentidos de empeorar el aspecto y criticar una conducta. [DLE](https://dle.rae.es/afear) |
| ES | `afectividad` | Se quitan la etiqueta y la explicación psicológica; se expresan directamente los sentimientos y la reacción emocional. [DLE](https://dle.rae.es/afectividad) |
| ES | `afectivo` | Se elimina la etiqueta adjetiva y se explica su relación con sentimientos y emociones. [DLE](https://dle.rae.es/afectivo) |
| ES | `afelpado` | Se cambia la comparación con «felpa» por una explicación directa de su superficie. [DLE](https://dle.rae.es/afelpado) |
| ES | `afeminar` | Se explican directamente la acción y su uso pronominal; se conserva una nota sencilla sobre el posible insulto. [DLE](https://dle.rae.es/afeminar) |
| ES | `aficionar` | Se cambia la etiqueta verbal por la idea de hacer que algo guste; se conserva el sentido pronominal. [DLE](https://dle.rae.es/aficionar) |
| ES | `afiladora` | Se sustituyen la etiqueta y los detalles técnicos por la máquina y la persona que afila. [DLE](https://dle.rae.es/afilador) |

Las ocho fichas estaban activas en el runtime y no constaban como excluidas. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 542

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aflamencado` | Se explica directamente su relación con el flamenco y se conservan ejemplos claros. [DLE](https://dle.rae.es/aflamencado) |
| ES | `aflictivo` | Se cambia «aflicción» por palabras comunes y se eligen sinónimos que encajan con el ejemplo. [DLE](https://dle.rae.es/aflictivo) |
| ES | `afligir` | Se resumen los sentidos de causar tristeza, dolor o preocupación y de sentirse así. [DLE](https://dle.rae.es/afligir) |
| ES | `afluente` | Se explican directamente el río que llega a otro mayor y el uso de muchas palabras. [DLE](https://dle.rae.es/afluente) |
| ES | `afonico` | Se explican por separado la pérdida o debilidad de la voz y el sonido débil. [DLE](https://dle.rae.es/af%C3%B3nico) |
| ES | `aforismo` | Se sustituye la explicación abstracta por una frase breve que expresa una idea o enseñanza. [DLE](https://dle.rae.es/aforismo) |
| ES | `afrancesar` | Se explica directamente dar o adoptar un estilo francés; se simplifican los sinónimos. [DLE](https://dle.rae.es/afrancesar) |
| ES | `afrentar` | Se explican con verbos comunes el insulto y el sentido de sentir vergüenza. [DLE](https://dle.rae.es/afrentar) |

Las ocho fichas estaban activas en el runtime antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 543

| Idioma | ID | Decisión |
|---|---|---|
| ES | `afrodisiaco` | Se explica directamente su efecto; el ejemplo muestra una afirmación de un anuncio, no un hecho médico. [DLE](https://dle.rae.es/afrodis%C3%ADaco) |
| ES | `afrutado` | Se sustituye la etiqueta adjetiva por «sabe o huele a fruta» y se corrige el ejemplo del sinónimo. [DLE](https://dle.rae.es/afrutado) |
| ES | `aftoso` | Se explica qué son las aftas con palabras sencillas y se conserva el sentido de relación. [DLE](https://dle.rae.es/aftoso) |
| ES | `agachar` | Se quitan las etiquetas gramaticales y se explican con claridad los sentidos del cuerpo y la postura. [DLE](https://dle.rae.es/agachar) |
| ES | `agape` | Se incluyen el sentido de comida de celebración y el uso religioso antiguo. [DLE](https://dle.rae.es/%C3%A1gape) |
| ES | `agarradera` | Se sustituye la etiqueta de género por una explicación directa de la pieza para agarrar. [DLE](https://dle.rae.es/agarradera) |
| ES | `agarron` | Se explican el tirón y el sentido regional de pelea breve con palabras comunes. [DLE](https://dle.rae.es/agarr%C3%B3n) |
| ES | `agarrotar` | Se simplifican la acción con cuerdas y el sentido de poner rígida una parte del cuerpo. [DLE](https://dle.rae.es/agarrotar) |

Las ocho fichas estaban activas en el runtime antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 544

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agasajado` | Se explica quién recibe regalos o atenciones y se quita la etiqueta gramatical. [DLE](https://dle.rae.es/agasajado) |
| ES | `agasajar` | Se sustituyen la etiqueta verbal y «deferencia» por palabras comunes. [DLE](https://dle.rae.es/agasajar) |
| ES | `agasajo` | Se resumen la atención y el regalo con palabras directas. [DLE](https://dle.rae.es/agasajo) |
| ES | `agata` | Se elimina el término mineralógico y se conservan las bandas de colores. [DLE](https://dle.rae.es/%C3%A1gata) |
| ES | `agenciar` | Se explica directamente conseguir algo haciendo lo necesario; se cambia el ejemplo. [DLE](https://dle.rae.es/agenciar) |
| ES | `agigantar` | Se explican el efecto de hacer algo enorme y el sentido de crecer. [DLE](https://dle.rae.es/agigantar) |
| ES | `agilizar` | Se explica directamente hacer algo más rápido y fácil. [DLE](https://dle.rae.es/agilizar) |
| ES | `agitado` | Se explica directamente el pulso rápido o la respiración rápida. [DLE](https://dle.rae.es/agitado) |

Las ocho fichas estaban activas antes de la revisión. La ficha revisada fue `agitado`; la entrada `agitado-1562-2` es distinta y sigue excluida en `editorial-exclusions-es.json`, con el motivo «Candidato incluido en la auditoría editorial; excluir del runtime y de futuras ingestas». No se añadieron exclusiones.

## Lote 545

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aglomerado` | Se distinguen el material compacto y el combustible con palabras comunes; el ejemplo y el sinónimo corresponden al combustible. [DLE](https://dle.rae.es/aglomerado) |
| ES | `aglomerar` | Se quitan las etiquetas gramaticales y se explica el sentido de juntar cosas o personas; el ejemplo muestra una multitud. [DLE](https://dle.rae.es/aglomerar) |
| ES | `agnosticismo` | Se explica directamente la idea de que no podemos saber si Dios existe; el ejemplo la sitúa en una conversación. [DLE](https://dle.rae.es/agnosticismo) |
| ES | `agnostico` | Se explican con palabras sencillas la creencia y el uso para una persona; se adapta el ejemplo al sinónimo. [DLE](https://dle.rae.es/agn%C3%B3stico) |
| ES | `agobiador` | Se reemplaza la definición circular por cansancio o preocupación; el ejemplo muestra un ruido que impide dormir. [DLE](https://dle.rae.es/agobiador) |
| ES | `agolpar` | Se explica juntar de golpe y el uso para personas que se juntan; se ilustra una multitud en una entrada. [DLE](https://dle.rae.es/agolpar) |
| ES | `agonico` | Se cambia «que agoniza» por una explicación directa sobre los últimos momentos antes de morir. [DLE](https://dle.rae.es/ag%C3%B3nico) |
| ES | `agonizar` | Se explican con palabras comunes el sentido de estar cerca de morir y los sentidos figurados de sufrir mucho o estar por terminar. [DLE](https://dle.rae.es/agonizar) |

Las ocho fichas estaban activas en el runtime v6259 antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 546

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agorafobia` | Se explica el miedo a no poder salir o pedir ayuda; el ejemplo muestra una situación cotidiana y evita limitarlo a espacios abiertos. [DLE](https://dle.rae.es/agorafobia), [NHS](https://www.nhs.uk/mental-health/conditions/agoraphobia/) |
| ES | `agorar` | Se explica directamente el anuncio de algo malo y se conserva como uso antiguo el sentido de predecir con señales. [DLE](https://dle.rae.es/agorar) |
| ES | `agorero` | Se sustituyen las etiquetas gramaticales y «agüeros» por palabras comunes; el ejemplo refleja el sentido pesimista. [DLE](https://dle.rae.es/agorero) |
| ES | `agotable` | Se reemplaza la definición circular por «que puede acabarse»; el ejemplo y el sinónimo describen un recurso limitado. [DLE](https://dle.rae.es/agotable) |
| ES | `agotamiento-laboral` | Se quita la metáfora «vacío» y la duración no justificada; se explican el cansancio, la distancia del trabajo y el menor rendimiento. [OMS](https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon) |
| ES | `agotante` | Se cambia la definición circular por «que cansa mucho» y se conserva el ejemplo de la caminata. [DLE](https://dle.rae.es/agotante) |
| ES | `agraciado` | Se explican por separado el atractivo y la buena suerte; se corrige el ejemplo para que coincida con el sinónimo. [DLE](https://dle.rae.es/agraciado) |
| ES | `agraciar` | Se sustituyen etiquetas y «gracia» por palabras comunes; se mantienen los sentidos de mejorar el aspecto y conceder un favor. [DLE](https://dle.rae.es/agraciar) |

Las ocho fichas estaban activas en el runtime v6260 antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 547

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agravador` | Se quita la etiqueta gramatical y se explica directamente que algo empeora una situación; el ejemplo concreta el efecto de la falta de descanso. [DLE](https://dle.rae.es/agravador) |
| ES | `agravante-lexical1` | Se reemplazan etiquetas y «agravatorio» por una explicación directa; el ejemplo conserva el sentido de aumentar el daño o el riesgo. [DLE](https://dle.rae.es/agravante) |
| ES | `agravar` | Se eliminan etiquetas gramaticales y palabras difíciles; se mantienen los sentidos de empeorar, aumentar el peso, exagerar la gravedad y cargar impuestos. [DLE](https://dle.rae.es/agravar) |
| ES | `agraviante` | Se cambia la definición circular y se explican con palabras comunes el uso para algo ofensivo y para quien ofende. [DLE](https://dle.rae.es/agraviante) |
| ES | `agraviar` | Se sustituyen la etiqueta verbal y «agravio» por acciones directas: ofender, perjudicar o tratar injustamente. [DLE](https://dle.rae.es/agraviar) |
| ES | `agravio` | Se resumen en dos frases los sentidos de ofensa contra la fama o el honor y de daño a derechos o intereses. [DLE](https://dle.rae.es/agravio) |
| ES | `agremiar` | Se sustituyen las etiquetas gramaticales y «gremio» por una explicación sencilla sobre unir a personas del mismo oficio. [DLE](https://dle.rae.es/agremiar) |
| ES | `agresion` | Se explican directamente el ataque que busca hacer daño y el ataque armado de un país contra otro; se quitan las afirmaciones legales generales. [DLE](https://dle.rae.es/agresi%C3%B3n) |

Las ocho fichas estaban activas en el runtime v6261 antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 548

| Idioma | ID | Decisión |
|---|---|---|
| ES | `amoscarse` | Se explica directamente la desconfianza y se cambia la etiqueta «coloquial» por una nota sencilla sobre el uso informal; se conserva el ejemplo de sospecha. [DLE](https://dle.rae.es/amoscar) |
| ES | `agresor` | Se simplifican la definición y el ejemplo; se conserva el uso para una persona y para un país atacante sin afirmar culpabilidad legal. [DLE](https://dle.rae.es/agresor) |
| ES | `agreste` | Se expresan en dos frases los sentidos de campo, terreno sin cultivar y persona poco amable; se simplifican el paisaje y su sinónimo. [DLE](https://dle.rae.es/agreste) |
| ES | `agriar` | Se quitan las etiquetas gramaticales y los sinónimos técnicos; se conservan los sentidos de volver agrio un alimento y hacer que alguien se enoje. [DLE](https://dle.rae.es/agriar) |
| ES | `agricultura` | Se reemplaza la definición técnica por la actividad de cultivar la tierra; se cambia el sinónimo por una frase más clara y se ajusta el ejemplo. [DLE](https://dle.rae.es/agricultura) |
| ES | `agrietar` | Se quitan la etiqueta y los términos similares poco comunes; se explica directamente hacer grietas y que algo se agriete. [DLE](https://dle.rae.es/agrietar) |
| ES | `agrimensor` | Se reemplaza la definición circular por una explicación directa de medir terrenos y marcar sus límites; se simplifica el sinónimo. [DLE](https://dle.rae.es/agrimensor) |
| ES | `agrimensura` | Se cambia la definición técnica por medir terrenos y conocer sus límites; se simplifican el ejemplo y el sinónimo. [DLE](https://dle.rae.es/agrimensura) |

Las ocho fichas estaban activas en el runtime antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos en contexto. No se añadieron exclusiones.

## Lote 549

| Idioma | ID | Decisión |
|---|---|---|
| ES | `agro` | Se explica directamente el campo y el uso para las actividades agrícolas y ganaderas. [DLE](https://dle.rae.es/agro) |
| ES | `agroindustria` | Se cambia la lista técnica de materias primas por una explicación breve del conjunto de industrias. [DLE](https://dle.rae.es/agroindustria) |
| ES | `agronomia` | Se explica la ciencia con palabras comunes y se cambia el ejemplo por una situación de trabajo. [DLE](https://dle.rae.es/agronom%C3%ADa) |
| ES | `agrumar` | Se quitan la etiqueta verbal y la explicación redundante; el ejemplo muestra cómo se forman grumos. [DLE](https://dle.rae.es/agrumar) |
| ES | `agrupable` | Se quita la etiqueta gramatical y se reemplaza «susceptible» por «se puede juntar». [DLE](https://dle.rae.es/agrupable) |
| ES | `agrupador` | Se explican directamente sus usos para algo o alguien que reúne elementos; se simplifican el sinónimo y el ejemplo. [DLE](https://dle.rae.es/agrupador) |
| ES | `agrupar` | Se quita la etiqueta verbal y se explican con palabras comunes el sentido de juntar y el uso pronominal. [DLE](https://dle.rae.es/agrupar) |
| ES | `agrura` | Se explica el sabor ácido y el uso para el ardor de estómago en algunos países; se ajustan el sinónimo y el ejemplo. [DLE](https://dle.rae.es/agrura) |

Las ocho fichas estaban activas en el runtime antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 550

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aguachinar` | Se quitan la etiqueta y los detalles repetidos; se explican el daño por exceso de agua y el uso para terrenos. [DLE](https://dle.rae.es/aguachinar) |
| ES | `aguadilla` | Se explica directamente la broma de sumergir la cabeza y se cambia el sinónimo difícil. [DLE](https://dle.rae.es/aguadilla) |
| ES | `aguamarina` | Se reemplaza la definición mineralógica por una explicación de la piedra y su color. [DLE](https://dle.rae.es/aguamarina) |
| ES | `aguamiel` | Se explican con palabras comunes el jugo del maguey y el agua con miel; se conserva el uso de México. [DLE](https://dle.rae.es/aguamiel) |
| ES | `aguanoso` | Se quita la etiqueta y se explica directamente que algo está lleno de agua o muy húmedo. [DLE](https://dle.rae.es/aguanoso) |
| ES | `aguantable` | Se sustituye la explicación larga por «que se puede aguantar». [DLE](https://dle.rae.es/aguantable) |
| ES | `aguantaderas` | Se quita la etiqueta gramatical y se explica directamente como paciencia para soportar algo difícil. [DLE](https://dle.rae.es/aguantaderas) |
| ES | `aguantador` | Se quita la etiqueta gramatical y se explica directamente quién aguanta bien el esfuerzo o el dolor. [DLE](https://dle.rae.es/aguantador) |

Las ocho fichas estaban activas en el runtime antes de la revisión y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 551

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aguar` | Se explica directamente cómo se rebaja un líquido y cómo se estropea un momento alegre. [DLE](https://dle.rae.es/aguar) |
| ES | `aguarras` | Se explica el uso del aguarrás para diluir pintura y limpiar pinceles. [DLE](https://dle.rae.es/aguarr%C3%A1s) |
| ES | `aguazal` | Se explica directamente como terreno bajo donde queda agua de lluvia. [DLE](https://dle.rae.es/aguazal) |
| ES | `aguazar` | Se sustituye la etiqueta gramatical por la acción de llenar de agua un terreno. [DLE](https://dle.rae.es/aguazar) |
| ES | `agudizar` | Se explica cómo aumenta un dolor o problema y cómo se afinan los sentidos. [DLE](https://dle.rae.es/agudizar) |
| ES | `aguerrido` | Se expresa con palabras comunes que alguien es valiente o tiene experiencia en una actividad. [DLE](https://dle.rae.es/aguerrido) |
| ES | `aguijar` | Se explica cómo apurar a un animal y animar a una persona. [DLE](https://dle.rae.es/aguijar) |
| ES | `aguijonazo` | Se explican el pinchazo, el estímulo fuerte y el comentario hiriente. [DLE](https://dle.rae.es/aguijonazo) |

Estas ocho fichas estaban activas en el runtime v6265 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 552

| Idioma | ID | Decisión |
|---|---|---|
| ES | `aguijonear` | Se explican el pinchazo y el uso de insistir o animar a alguien. [DLE](https://dle.rae.es/aguijonear) |
| ES | `aguinaldo` | Se resume como regalo y pago extra, con ejemplos sencillos y sin notas sobre variaciones por país. [DLE](https://dle.rae.es/aguinaldo) |
| ES | `agujerear` | Se mantiene la definición breve y directa; se quita la etiqueta gramatical. [DLE](https://dle.rae.es/agujerear) |
| ES | `agusanarse` | Se explica como llenarse de gusanos con un ejemplo de fruta. [DLE](https://dle.rae.es/agusanarse) |
| ES | `agustino` | Se explica quién pertenece a esa orden y qué se relaciona con ella o con san Agustín. [DLE](https://dle.rae.es/agustino) |
| ES | `aguzar` | Se explican la punta o el filo y la atención de los sentidos o la mente. [DLE](https://dle.rae.es/aguzar) |
| ES | `ahinco` | Se reemplaza la definición larga por «esfuerzo y empeño con que haces algo». [DLE](https://dle.rae.es/ah%C3%ADnco) |
| ES | `ahito` | Se explica que alguien ha comido hasta quedar lleno y se conserva el sentido de hartazgo. [DLE](https://dle.rae.es/ah%C3%ADto) |

Estas ocho fichas estaban activas en el runtime v6265 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 553

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ahogadilla` | Se explica directamente la broma de sumergir la cabeza y se mantiene el ejemplo de piscina. [DLE](https://dle.rae.es/ahogadilla) |
| ES | `ahondar` | Se explican el sentido físico y el uso de investigar un tema. [DLE](https://dle.rae.es/ahondar) |
| ES | `ahorcajarse` | Se reemplaza «a horcajadas» por la posición de las piernas. [DLE](https://dle.rae.es/ahorcajarse) |
| ES | `ahuecar` | Se describen con palabras comunes los sentidos de hacer un hueco y esponjar algo. [DLE](https://dle.rae.es/ahuecar) |
| ES | `ahumar` | Se explica el uso del humo para dar sabor o conservar alimentos, y para llenar algo de humo. Se actualiza la corrección editorial de sus sinónimos. [DLE](https://dle.rae.es/ahumar) |
| ES | `aikido` | Se resume como arte marcial que usa la fuerza del atacante; se corrige el género del ejemplo del sinónimo. [DLE](https://dle.rae.es/aikido) |
| ES | `airbag` | Se explica como bolsa que se infla en un choque. La exclusión documentada para EN no se aplica a esta ficha ES. [DLE](https://dle.rae.es/airbag) |
| ES | `airear` | Se explican los usos de ventilar y dar a conocer un asunto. [DLE](https://dle.rae.es/airear) |

Estas ocho fichas estaban activas en el runtime ES v6266. No había una exclusión editorial en español para ellas. No se añadieron exclusiones.

## Lote 554

| Idioma | ID | Decisión |
|---|---|---|
| ES | `airoso` | Se separan los sentidos de lugar ventoso, persona elegante y salida con éxito. Se cambia el ejemplo para mostrar un solo sentido. [DLE](https://dle.rae.es/airoso) |
| ES | `aislacionismo` | Se explica directamente la política de un país que evita intervenir en asuntos de otros países. [DLE](https://dle.rae.es/aislacionismo) |
| ES | `aislamiento` | Se resumen la separación, la medida contra contagios y la protección física sin etiquetas técnicas. [DLE](https://dle.rae.es/aislamiento) |
| ES | `aislamiento-termico` | Se explica cómo una capa reduce el paso del calor entre dentro y fuera de la casa. [DLE](https://dle.rae.es/aislamiento) [IDAE](https://www.idae.es/glosario/aislamiento-termico) |
| ES | `ajardinar` | Se explican los usos de convertir un terreno en jardín y llenar un lugar de jardines. Se actualiza la corrección de sinónimos para que no restaure «jardinear». [DLE](https://dle.rae.es/ajardinar) |
| ES | `ajenidad` | Se explica la relación laboral con palabras comunes. Se actualizan la corrección y la capa de rebase que la sobrescriben. [DLE](https://dle.rae.es/ajenidad) |
| ES | `ajerezado` | Se define como adjetivo aplicado a un vino parecido al jerez y se corrige el ejemplo, que hablaba de una salsa. [DLE](https://dle.rae.es/ajerezado) |
| ES | `ajustable` | Se sustituye la definición extensa por una frase corta sobre regular algo para adaptarlo. [DLE](https://dle.rae.es/ajustable) |

Estas ocho fichas estaban activas en el runtime ES v6267 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 555

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ajustar` | Se simplifica la acepción de encajar en un espacio o con otra cosa. Se cambia el ejemplo del cinturón, que no combinaba bien con «encajar». [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-acordar-precio` | La definición y el ejemplo expresan de forma sencilla el acuerdo sobre el precio. [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-adaptar-norma` | Se cambia «corresponda» por palabras más directas para explicar el ajuste a una norma o situación. [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-apretar-partes` | Se aclara que apretar las partes hace que encajen. Se conserva el ejemplo de los tornillos. [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-liquidar-cuenta` | Se sustituye «liquidar el importe» por la acción concreta de calcular lo debido y pagar la cuenta. Se cambia el ejemplo. [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-reconciliar` | Se explica el sentido con «hacer las paces» y se cambia «los vecinos» por «ambas partes» en el ejemplo. [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-regular-aparato` | Se explica el ajuste como un cambio en el funcionamiento del aparato. Se actualiza el ejemplo y su sinónimo. [DLE](https://dle.rae.es/ajustar) |
| ES | `ajustar-venir-justo` | Se explica que algo tiene el tamaño necesario para encajar. [DLE](https://dle.rae.es/ajustar) |

Estas ocho fichas estaban activas en el runtime ES v6268 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

Nota técnica de regeneración: se quitó una operación redundante en la corrección de `monoculo`. La regla quitaba «anteojo» antes de volver a incluirlo en la lista final de sinónimos; el contenido resultante no cambia.

## Lote 556

| Idioma | ID | Decisión |
|---|---|---|
| ES | `ajusticiado` | Se quita la etiqueta gramatical y se explica con palabras directas que se trata de una persona condenada a muerte y ejecutada. Se retira el sinónimo «reo ejecutado». [DLE](https://dle.rae.es/ajusticiado) |
| ES | `ajusticiar` | Se quita «verbo transitivo» y se explica directamente la acción. Se cambia «justiciar» por el sinónimo más conocido «matar». [DLE](https://dle.rae.es/ajusticiar) |
| ES | `al-por-mayor` | Se elimina la explicación metalingüística y se resume la compra o venta de productos en grandes cantidades para otras tiendas. [DLE](https://dle.rae.es/mayor) |
| ES | `al-por-menor` | Se cambia «comercio minorista» por «pequeñas cantidades» y se rehace el ejemplo para mostrar una venta directa al cliente. [DLE](https://dle.rae.es/menor) |
| ES | `idle-engine-es` | Se quita «dicho de un motor» y se explica directamente cuándo funciona despacio. [DLE](https://dle.rae.es/ralent%C3%AD) |
| ES | `ralenti-3` | La definición y el ejemplo ya explican con claridad el ritmo lento de una actividad. Se conservan. [DLE](https://dle.rae.es/ralent%C3%AD) |
| ES | `alabastro` | Se quita la etiqueta gramatical y se conservan el color, la facilidad para tallar la piedra y su uso en esculturas. [DLE](https://dle.rae.es/alabastro) |
| ES | `alambicado` | Se quita «adjetivo» y se explican la dificultad de entenderlo y sus muchos detalles. Se simplifica la lista de sinónimos. [DLE](https://dle.rae.es/alambicado) |

Estas ocho fichas estaban activas en el runtime ES v6269 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones.

## Lote 557

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alambique` | Se explica directamente cómo separa sustancias este aparato y se retira el sinónimo técnico «aparato de destilación». Se conserva el ejemplo del alcohol. [DLE](https://dle.rae.es/alambique) |
| ES | `alambrada` | Se separan en dos frases breves el uso como valla y el uso militar con púas. Se conservan los sinónimos y el ejemplo del primer sentido. [DLE](https://dle.rae.es/alambrada) |
| ES | `alambrado` | La definición, los sinónimos y el ejemplo ya son claros. Se conservan; se actualiza la ficha canónica para que coincida con la capa editorial vigente. [DLE](https://dle.rae.es/alambrado) |
| ES | `alambrar` | Se quita la etiqueta «verbo transitivo» y se explica directamente la acción de cerrar un terreno con alambre. [DLE](https://dle.rae.es/alambrar) |
| ES | `alambrera` | Se quita la etiqueta gramatical y se describe directamente la malla de alambre. Se conserva el ejemplo de la ventana. [DLE](https://dle.rae.es/alambrera) |
| ES | `alar` | Se quitan la etiqueta gramatical y la de arquitectura. Se explica con palabras directas qué parte del tejado es y qué hace. [DLE](https://dle.rae.es/alar) |
| ES | `alargadera` | Se quita la etiqueta gramatical y se resume el uso de la pieza o el cable para alargar algo o llegar más lejos. [DLE](https://dle.rae.es/alargadera) |
| ES | `alargador` | Se quitan las etiquetas gramaticales y se separan en dos frases breves los sentidos de «que alarga» y del cable o pieza. [DLE](https://dle.rae.es/alargador) |

Las ocho fichas estaban activas en el runtime ES v6271 y no constaban como excluidas. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones. La compilación v6272 confirma que las ocho siguen activas y recoge las definiciones revisadas.

## Lote 558

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alarido` | Se quita la etiqueta gramatical y se explica directamente qué expresa este grito. El ejemplo y los sinónimos ya eran claros. [DLE](https://dle.rae.es/alarido) |
| ES | `alarmismo` | Se quita la etiqueta gramatical y se explica directamente cómo se exagera un peligro o se difunden rumores falsos. Se retira «sensacionalismo», que puede ser menos claro. [DLE](https://dle.rae.es/alarmismo) |
| ES | `alaui` | Se explica con palabras directas la relación con la familia gobernante de Marruecos y el uso para una persona. Se conserva «alauita» como variante y se quita la paráfrasis duplicada de la forma fusionada para que no reaparezca al combinar sus sinónimos. [DLE](https://dle.rae.es/alau%C3%AD) |
| ES | `albanal` | Se quita la etiqueta gramatical y se separan el desagüe y el uso para un lugar muy sucio. Se cambia «albañar» por «desagüe» y se actualiza el ejemplo. [DLE](https://dle.rae.es/alba%C3%B1al) |
| ES | `albarca` | La ficha ES está activa; la exclusión EN del mismo ID corresponde a una voz española dentro del diccionario inglés. Se explica cómo se sujeta el calzado y se añade el sentido de zapato de madera. Se conservan «abarca» y «zueco» como sinónimos de esos sentidos. [DLE](https://dle.rae.es/albarca) [zueco](https://dle.rae.es/zueco) |
| ES | `albardar` | Se quita la etiqueta gramatical y se separan en frases breves el uso con animales y los dos usos de cocina. Se cambian los sinónimos técnicos y el ejemplo. [DLE](https://dle.rae.es/albardar) |
| ES | `albor` | Se separan los sentidos de blancura, amanecer, comienzo y juventud. Se retira «albura» y se simplifica «luz del alba». [DLE](https://dle.rae.es/albor) |
| ES | `alborada` | Se quita la etiqueta gramatical y se separan sus usos de amanecer, música, composición y asunto militar. Se cambian los sinónimos menos claros y el ejemplo. [DLE](https://dle.rae.es/alborada) |

Las ocho fichas estaban activas en el runtime ES v6272 y no constaban como excluidas. Se revisaron definición, sinónimos y ejemplos. No se añadieron exclusiones. La compilación v6274 confirma que las ocho siguen activas y recoge las definiciones revisadas.

## Lote 559

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alborotado` | Se quitan las etiquetas gramaticales. Se separan los sentidos del pelo y de una persona; se conserva un solo sentido en el ejemplo. [DLE](https://dle.rae.es/alborotado) |
| ES | `alborotar` | Se quitan las etiquetas gramaticales y se separan sus usos para inquietar, provocar una rebelión, agitar el agua o causar alegría. Se marca como poco frecuente este último uso. [DLE](https://dle.rae.es/alborotar) |
| ES | `alborozado` | Se reemplaza la definición circular por «muy alegre» y se simplifican los sinónimos. [DLE](https://dle.rae.es/alborozado) |
| ES | `alborozar` | Se explica directamente que es causar mucha alegría. Se retiran etiquetas gramaticales y sinónimos menos claros. [DLE](https://dle.rae.es/alborozar) |
| ES | `alborozo` | Se resume como «alegría muy grande» y se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/alborozo) |
| ES | `albur` | Se explican con frases breves sus sentidos activos: juego de palabras de doble sentido, pez, azar y cartas del monte. El ejemplo ilustra el juego de palabras. [DLE](https://dle.rae.es/albur) |
| ES | `alcahuetear` | Se quita la etiqueta gramatical y se explican con palabras directas la ayuda en una relación amorosa y el encubrimiento. Se retira «celestinear» como sinónimo menos conocido. [DLE](https://dle.rae.es/alcahuetear) [alcahuete](https://dle.rae.es/alcahuete) |
| ES | `alcahueteria` | Se separan en dos frases la ayuda en una relación amorosa y el encubrimiento de una falta. Se retira «celestinaje». [DLE](https://dle.rae.es/alcahueter%C3%ADa) |

Las ocho fichas estaban activas en el runtime ES v6274 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones. La compilación v6276 confirma que las ocho siguen activas y recoge las definiciones revisadas.

## Lote 560

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alcaidia` | Se explica directamente el cargo de quien dirige una fortaleza y el territorio o la fortaleza bajo su mando. Se simplifican los sinónimos y el ejemplo. [DLE](https://dle.rae.es/alcaid%C3%ADa) |
| ES | `alcaldada` | Se quita la etiqueta gramatical y se resume el acto arbitrario de un alcalde o de otra autoridad. Se simplifica el ejemplo y se conserva «abuso de autoridad». [DLE](https://dle.rae.es/alcaldada) |
| ES | `alcaldia` | Se explican el cargo, la sede municipal y el uso territorial en algunos países. Se actualiza el parche bilingüe que sobrescribía la ficha española. [DLE](https://dle.rae.es/alcald%C3%ADa) |
| ES | `alcaloide` | Se quitan los tecnicismos químicos y se explica que suele proceder de plantas y actuar en el cuerpo. Se usan la nicotina y su ejemplo para aclarar el sentido. [DLE](https://dle.rae.es/alcaloide) |
| ES | `alcancia` | Se reduce la definición a la ranura y a cómo se sacan las monedas. Se conserva «hucha» y se añade una paráfrasis sencilla. [DLE](https://dle.rae.es/alcanc%C3%ADa) |
| ES | `alcanzable` | Se quita la etiqueta gramatical y se conserva la idea de que algo puede lograrse con facilidad. Se retiran sinónimos menos claros. [DLE](https://dle.rae.es/alcanzable) |
| ES | `alcaparrado` | Se quita la etiqueta gramatical y se explica como comida preparada con alcaparras. Se simplifica el sinónimo y se ajusta el ejemplo. [DLE](https://dle.rae.es/alcaparrado) |
| ES | `alcoholera` | La definición y el sinónimo ya eran claros. Se corrige el ejemplo con sinónimo para que describan la misma situación. [DLE](https://dle.rae.es/alcoholero) |

Las ocho fichas estaban activas en el runtime ES v6276 y no constaban como excluidas. Se revisaron sus definiciones, sinónimos y ejemplos. No se añadieron exclusiones. La compilación sinonimia-v6278 confirma que las ocho siguen activas y recoge las definiciones y ejemplos revisados.

## Lote 561

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alcoholero` | Se quitan las etiquetas gramaticales y se explican el uso para algo relacionado con el alcohol, la fábrica y el recipiente cosmético. Se simplifican sinónimos y ejemplo. [DLE](https://dle.rae.es/alcoholero) |
| ES | `alcoholimetro` | Se explica qué mide el aparato y cómo lo usa la policía. [DLE](https://dle.rae.es/alcohol%C3%ADmetro) |
| ES | `alcoholismo` | Se explica directamente la dependencia del alcohol. Se retiran el tecnicismo «etilismo» y la paráfrasis menos clara; se alinea el ejemplo. [DLE](https://dle.rae.es/alcoholismo) |
| ES | `alcor` | Se cambia la descripción técnica por «colina baja» y se conserva el sinónimo más claro. Se alinea el ejemplo. [DLE](https://dle.rae.es/alcor) |
| ES | `alcoranico` | Se quita la etiqueta gramatical y se explica directamente la relación con el Corán. Se conserva «coránico» como sinónimo y se alinea el ejemplo. [DLE](https://dle.rae.es/alcor%C3%A1nico) |
| ES | `alcornocal` | Se explica como lugar donde crecen muchos alcornoques. Se retiran sinónimos menos claros y se alinea el ejemplo. [DLE](https://dle.rae.es/alcornocal) |
| ES | `alcorque` | Se explica directamente el hoyo que retiene el agua de riego. Se alinea el sinónimo y el ejemplo. [DLE](https://dle.rae.es/alcorque) |
| ES | `alcotana` | Se quita la etiqueta gramatical y se explica para qué sirve la herramienta con palabras más comunes. Se conserva «piqueta de albañil» y se alinea el ejemplo. [DLE](https://dle.rae.es/alcotana) |

Las ocho fichas estaban activas en el runtime ES sinonimia-v6279 y no constaban como excluidas. No se añadieron exclusiones. La compilación ES sinonimia-v6280 confirma que las ocho siguen activas y muestra las definiciones, sinónimos y ejemplos revisados.


## Lote 562

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alcurnia` | Se explica como origen familiar, sobre todo noble o distinguido. Se simplifican los sinónimos y se alinea el ejemplo. [DLE](https://dle.rae.es/alcurnia) |
| ES | `alcuza` | Se explica como recipiente para guardar y servir aceite, y se conserva el uso regional para el soporte de condimentos. Se comprueban sinónimos y ejemplo. [DLE](https://dle.rae.es/alcuza) |
| ES | `aldaba` | Se quita la etiqueta gramatical y se explican con frases breves sus dos usos activos: llamar a la puerta y mantenerla cerrada. Se retiran sinónimos menos claros. [DLE](https://dle.rae.es/aldaba) |
| ES | `aldabada` | Se explica directamente como golpe para llamar con la aldaba. Se alinea el sinónimo con el ejemplo. [DLE](https://dle.rae.es/aldabada) |
| ES | `aldabon` | Se sustituye la definición circular por una explicación directa de la pieza que se usa para llamar. Se conserva «llamador grande». [DLE](https://dle.rae.es/aldab%C3%B3n) |
| ES | `aldabonazo` | Se cambia la descripción técnica por «golpe fuerte en la puerta para llamar» y se alinea el ejemplo. [DLE](https://dle.rae.es/aldabonazo) |
| ES | `aleatoriedad` | Se explica con palabras directas la relación con el azar y los patrones. Se retira «imprevisibilidad» como sinónimo impreciso y se alinea el ejemplo. [DLE](https://dle.rae.es/aleatoriedad) |
| ES | `aleccionador` | Se reduce a «que deja una enseñanza útil». Se retira «ejemplar», que puede tener otro sentido. [DLE](https://dle.rae.es/aleccionador) |

Las ocho fichas estaban activas en el runtime ES sinonimia-v6280 y no constaban como excluidas. No se añadieron exclusiones. La compilación ES sinonimia-v6282 confirma que las ocho siguen activas y muestra las definiciones, los sinónimos y los ejemplos revisados.

## Lote 563

| Idioma | ID | Decisión |
|---|---|---|
| ES | `almidonado` | Se explica con palabras directas el sentido de la prenda, la acción de almidonar y el uso para una persona. Se retira la etiqueta «coloquial». Se conserva un ejemplo cotidiano con «tieso». [DLE](https://dle.rae.es/almidonado) |

La ficha estaba activa en el runtime ES sinonimia-v6282 y no constaba como excluida. No se añadió ninguna exclusión. La corrección activa anterior había dejado fuera la acción de almidonar, presente en las fuentes y en el DLE; se repone en lenguaje sencillo. La compilación ES sinonimia-v6284 confirma la definición, los sinónimos y el ejemplo.

La compilación v6284 omitió temporalmente en memoria el alias ES `asentaderas` → «grupa», que el validador rechaza porque ya es sinónimo de otra entrada. La decisión fuente no se cambió. Esta incidencia de búsqueda no afecta a la ficha revisada.


La compilación v6282 omitió temporalmente, solo en memoria, seis alias de búsqueda que el validador rechaza por colisión: ES `abolengo` → «casta» y «Sangre», `bobalicon` → «idiota», `bigardia` → «vituperio»; EN `ancillary` → «appurtenant» y `future` → «hereafter». Las decisiones fuente no se cambiaron. Esas seis adiciones ya no aparecen en los archivos de decisiones vigentes. La incidencia no afecta a las ocho fichas revisadas.

## Lote 564

| Idioma | ID | Decisión |
|---|---|---|
| ES | `queja` | Se explica con palabras y sonidos que muestran dolor o descontento; se concreta el motivo en el ejemplo. [DLE](https://dle.rae.es/queja) |
| ES | `injuria` | Se define como una ofensa grave y se conserva la idea de daño al buen nombre. Se acortan el ejemplo y su sinónimo. [DLE](https://dle.rae.es/injuria) |
| ES | `pesame` | Se cambian «expresión de condolencia» y la lista formal de familiares por palabras de apoyo tras una muerte. Se conserva el ejemplo sencillo. [DLE](https://dle.rae.es/p%C3%A9same) |
| ES | `perreria-3` | Se explica directamente como enfado que alguien muestra con palabras o acciones. El ejemplo y «rabieta» ilustran el sentido. [DLE](https://dle.rae.es/perrer%C3%ADa) |
| ES | `soflama-artifice-to-deceive` | Se explica como palabras falsas para engañar. El vendedor y la artimaña aparecen en la misma situación. [DLE](https://dle.rae.es/soflama) |
| ES | `villania-indecent-expression` | Se explica directamente como palabra grosera o indecente. Se cambia el sinónimo metalingüístico por «grosería» y se alinea el ejemplo. [DLE](https://dle.rae.es/villan%C3%ADa) |

Las seis fichas estaban activas en el runtime ES sinonimia-v6284 y no constaban como excluidas. No se añadió ninguna exclusión. La compilación ES sinonimia-v6285 confirma las seis fichas, sus definiciones, sinónimos y ejemplos.

## Lote 565

| Idioma | ID | Decisión |
|---|---|---|
| ES | `alevosia` | Se explica el ataque y la falta de defensa con palabras directas; se conserva en una frase que la ley puede castigarlo más. Se mantiene «a traición» como sinónimo. [DLE](https://dle.rae.es/alevos%C3%ADa) |
| ES | `capsula` | Se explican por separado la cubierta soluble y el medicamento que contiene. El ejemplo y el sinónimo hablan del medicamento en cápsula. [DLE](https://dle.rae.es/c%C3%A1psula) |
| ES | `ceceo` | Se explica cómo se pronuncia la s sin términos de fonética. El ejemplo y el sinónimo describen la lengua entre los dientes. [DLE](https://dle.rae.es/ceceo) |
| ES | `autostop` | Se cambia la explicación larga por la acción concreta de pedir que te lleven gratis. Se conserva «hacer dedo». [DLE](https://dle.rae.es/autostop) |
| ES | `rabotazo` | Se define como un insulto acompañado de gestos groseros. El ejemplo y los sinónimos ilustran el sentido. [DLE](https://dle.rae.es/rabotazo) |
| ES | `duplicidad` | Se sustituye la definición abstracta por el engaño de ocultar lo que se piensa o se quiere. El ejemplo y el sinónimo expresan esa idea. [DLE](https://dle.rae.es/duplicidad) |

Las seis fichas estaban activas en el runtime ES `sinonimia-v6285`; no constaban como excluidas. Se actualizaron las fuentes canónicas, las capas editoriales que las podían sobrescribir y las decisiones de corrección. No se añadió ninguna exclusión.
## Lote 566

| Idioma | ID | Decisión |
|---|---|---|
| ES | `barbarismo` | Se separan el error al hablar o escribir, la palabra extranjera sin adaptar y el sentido de dicho o hecho imprudente. Se simplifica el sinónimo y el ejemplo. [DLE](https://dle.rae.es/barbarismo) |
| ES | `colegialidad` | Se explica como una forma de organización donde el grupo decide entre todos. Se reemplaza la definición circular y el sinónimo técnico. [DLE](https://dle.rae.es/colegialidad) |
| ES | `compostura-organization-of-a-whole` | Se cambia «modo en que se organizan» por una pregunta directa sobre cómo se ordenan las partes. Se mantiene «estructura» como sinónimo. [DLE](https://dle.rae.es/compostura) |
| ES | `condicional-modo-verbal` | Se explica el uso del tiempo verbal con una posibilidad y una petición amable. El ejemplo muestra «viajaría». [DLE](https://dle.rae.es/condicional) |
| ES | `curvatura` | Se acorta la definición a la curva de una línea, superficie o pieza. El camino ilustra el término y el sinónimo. [DLE](https://dle.rae.es/curvatura) |
| ES | `dejillo` | Se define como el tono particular de la voz al hablar. Se sustituye «acento» por un sinónimo más preciso. [DLE](https://dle.rae.es/dejillo) |

Las seis fichas estaban activas en el runtime ES `sinonimia-v6286`; no constaban como excluidas. Se actualizaron las fuentes canónicas disponibles y las capas editoriales que podían sobrescribirlas. No se añadió ninguna exclusión.
## Exclusiones editoriales detectadas

En la revisión de las decisiones editoriales del repositorio, 28 fichas ya auditadas tienen una exclusión explícita con motivo y fuente. Dieciocho ya no estaban en el runtime v6261; `andropausia` y `andalucismo` dejaron de estar activas en v6262, y `angaripola` no aparece en v6268. Las tablas de sus lotes anteriores registran la revisión que se hizo cuando estaban activas; estas exclusiones son su estado editorial actual y no se cuentan como entradas activas revisadas.

| ID | Motivo de exclusión | Evidencia |
|---|---|---|
| `alimara` | El DLE marca como desusada esta variante de «ahumada». | [DLE](https://dle.rae.es/alimara) |
| `alimental` | El DLE marca como desusado este adjetivo, equivalente a «que sirve para alimentar». | [DLE](https://dle.rae.es/alimental) |
| `alimpiador` | El DLE marca como desusada esta variante de «limpiador». | [DLE](https://dle.rae.es/alimpiador) |
| `alimpiar` | El DLE marca como desusado este verbo equivalente a «limpiar». | [DLE](https://dle.rae.es/alimpiar) |
| `alinoso` | El DLE marca como desusados sus dos sentidos («adornado, compuesto» y «cuidadoso, aplicado»). | [DLE](https://dle.rae.es/ali%C3%B1oso) |
| `alioj` | El DLE marca como desusada esta voz para «mármol». | [DLE](https://dle.rae.es/alioj) |
| `alisadura` | El DLE marca como desusada la acepción de «acción y efecto de alisar» y como poco usada la acepción plural de restos del alisado. | [DLE](https://dle.rae.es/alisadura) |
| `alivioso` | El DLE marca como desusado este adjetivo equivalente a «que da o procura alivio». | [DLE](https://dle.rae.es/alivioso) |
| `alizace` | El DLE marca como desusado este término para una zanja, especialmente la de los cimientos. | [DLE](https://dle.rae.es/alizace) |
| `almendrera` | Es otro nombre del almendro; las fichas de plantas y árboles están fuera del alcance editorial. | [DLE](https://dle.rae.es/almendrera) |
| `almiranta` | Acepción náutica histórica para el barco del almirante y acepción poco usada para su esposa; ambas tienen uso limitado. | [DLE](https://dle.rae.es/almiranta) |
| `almodrote` | Nombre poco conocido de una salsa tradicional de berenjena; la otra acepción está marcada como poco usada. | [DLE](https://dle.rae.es/almodrote) |
| `almondiga` | Variante popular no normativa de «albóndiga»; se conserva la forma estándar. | [DLE](https://dle.rae.es/alm%C3%B3ndiga) |
| `almondiguilla` | Variante antigua y popular de «albóndiga pequeña»; no tiene uso general actual. | [DLE](https://dle.rae.es/almondiguilla) |
| `almorron` | Voz rural restringida a Valladolid para un montículo que guía el agua de riego. | [DLE](https://dle.rae.es/almorr%C3%B3n) |
| `alon` | Sus sentidos son una pieza de un ave, un sombrero de ala grande en países concretos y una interjección desusada; todos quedan fuera del alcance editorial. | [DLE](https://dle.rae.es/al%C3%B3n) |
| `amigacho` | Sentido despectivo de «compañero de diversiones» ya cubierto por «amigote»; se conserva «amigacho» como sinónimo de búsqueda. | [DLE](https://dle.rae.es/amigacho) |
| `amiguero` | El DLE limita sus acepciones a varios países de América; es regional. | [DLE](https://dle.rae.es/amiguero) |
| `andalucismo` | Voz que nombra rasgos lingüísticos, culturales o políticos propios de Andalucía; no es vocabulario general panhispánico. | [DLE](https://dle.rae.es/andalucismo) |
| `andropausia` | Término médico poco conocido para el climaterio masculino. | [DLE](https://dle.rae.es/andropausia) |
| `angaripola` | Voz poco conocida y en parte antigua: nombra un tejido del siglo XVII y, en plural, adornos llamativos de mal gusto. | [DLE](https://dle.rae.es/angaripola) |
| `animalias` | El DLE marca como desusado este plural para los sufragios o las exequias. | [DLE](https://dle.rae.es/animalias) |
| `anivelar` | El DLE marca como desusadas sus dos acepciones y las remite a «nivelar». | [DLE](https://dle.rae.es/anivelar) |
| `ansina` | Forma rural y desusada de «así», según el DLE. | [DLE](https://dle.rae.es/ansina) |
| `antanazo` | «Antañazo» es coloquial y poco usado; significa «hace mucho tiempo». | [DLE](https://dle.rae.es/anta%C3%B1azo) |
| `anteojudo` | El DLE lo marca como despectivo y restringido a varios países de América. | [DLE](https://dle.rae.es/anteojudo) |
| `antiquismo` | Voz desusada que el DLE remite a «arcaísmo». | [DLE](https://dle.rae.es/antiquismo) |
| `anublar` | El DLE recoge un sentido de germanía y otro desusado, además de usos para cubrir el cielo y marchitar plantas. | [DLE](https://dle.rae.es/anublar) |

Al comparar las decisiones de exclusión editorial actuales con HEAD, los IDs presentes en fuentes y ausentes del runtime, y la tabla de evidencia, quedan pendientes de documentar 821 exclusiones ES y 553 EN. No se cuentan como entradas activas revisadas; falta vincular cada motivo con evidencia editorial verificable. Este recuento excluye las decisiones que solo quitan candidatos de sinónimos.

## Cobertura

En el inicio de esta auditoría, el runtime contenía 32.554 entradas ES y 27.254 EN. Un escaneo superficial señaló 6.893 definiciones ES y 5.427 EN con alguna frase de más de 12 palabras, además de 710 ES y 162 EN con más de dos frases. Son candidatas automáticas, no errores confirmados; el conteo no detecta por sí solo vocabulario difícil ni evalúa la precisión de cada sentido.

Los lotes 526–529 revisaron 32 definiciones con etiquetas o comentarios de uso. Los lotes 530–535 añadieron otras 42 fichas a esta revisión priorizada. Se explicó el significado directamente o se conservó una nota sencilla cuando ayudaba a entenderlo. En el runtime actual quedan 22 definiciones ES con «coloquial», todas pendientes, y ninguna EN con «colloquial». La ausencia de una ficha en el runtime no demuestra que esté excluida: solo se registra una exclusión cuando hay una decisión editorial documentada con motivo y evidencia. La locución incompleta `round2497-a-esparragar-idiom` consta como excluida en la nota del lote 1 y no forma parte de las entradas activas revisadas.

El runtime vigente es `sinonimia-v6294`: 28.191 entradas ES y 24.221 EN. El ledger registra 3.464 IDs ES y 3.466 EN revisados, y 28.016 ES y 23.111 EN pendientes. De esos pendientes, 26.975 ES y 22.203 EN siguen activos en el runtime. El recuento cruza los IDs del ledger con los índices activos; la ausencia de una ficha no se toma por sí sola como prueba de exclusión.

Los lotes 300–529 reúnen 1.773 filas sobre 1.761 fichas identificadas por idioma e ID (1.753 ES y 8 EN): 1.545 aparecían en el runtime en su verificación, 1.541 ES y 4 EN; 216 no aparecían. En las definiciones ES activas de esos lotes, ninguna frase superaba las 12 palabras; la más larga tenía 12. Se revisaron también sinónimos y ejemplos en contexto. En total, las tablas reúnen 3.136 filas y 3.058 fichas identificadas por idioma e ID (3.013 ES y 45 EN). De ellas, 2.401 están activas en el runtime v6274 (2.362 ES y 39 EN) y 657 no aparecen; esa ausencia no confirma por sí sola una exclusión editorial. No se añadieron exclusiones en los lotes 534–558. Los lotes 515–550 se verificaron en compilaciones anteriores; los lotes 551–552 se comprobaron en v6266, el lote 553 en v6267, el lote 554 en v6268, el lote 555 en v6269, el lote 556 en v6271, el lote 557 en v6272 y el lote 558 en v6274.

Los lotes 538–550 quedaron cerrados y se comprobaron en v6265. Los lotes 551–552 están compilados y verificados en v6266; el lote 553, en v6267; el lote 554, en v6268; el lote 555, en v6269; el lote 556, en v6271; el lote 557, en v6272; y el lote 558, en v6274. Ninguno figura como excluido. La revisión de las demás entradas activas sigue pendiente.

## Registro actual — 2026-12-02

Los lotes 161–166 revisaron 120 fichas por idioma. Se corrigieron definiciones, sinónimos y ejemplos de las fichas retenidas; los IDs excluidos y fusionados se verifican por separado de las fichas activas. En el lote 161 se conservó *Área* y nueve fichas EN; en el 162, cuatro fichas ES y once EN; en el 163, dos ES y once EN, además de tres fusiones; en el 164, siete ES y trece EN, además de dos fusiones; en el 165, seis ES y once EN; y en el 166, diez ES y siete EN, además de una fusión.

El runtime sinonimia-v6294 contiene 28.191 fichas ES y 24.221 EN. El ledger registra 3.464 fichas revisadas y 28.016 pendientes ES, y 3.466 revisadas y 23.111 pendientes EN; de las pendientes, 26.975 ES y 22.203 EN están activas. Se añadieron al ledger 27 fichas ES y 61 EN activas que no estaban en su foto inicial. Siguiente cursor: ES *Aromatoterapia*; EN *Bursitis*. La inspección focal confirma las exclusiones de los lotes 164–166 y las fusiones vigentes en el runtime.

Evidencia: scripts/ingest/wip/verify-batch161.cjs, verify-batch161-definitions.cjs, repair-batch162-language.cjs, verify-batch162.cjs, verify-batch162-definitions.cjs, verify-batch163.cjs y apply-batch164.cjs–apply-batch166.cjs. Los criterios están en [§3.1 de la especificación](spec.md#31-lectura-facil); la cobertura y las exclusiones se registran en scripts/ingest/wip/editorial-full-review.json y scripts/ingest/pipeline/decisions/editorial-exclusions-<idioma>.json.


## Revisión priorizada de marcas de uso — 2026-12-02 (registro complementario al lote 164)

Se revisaron cinco fichas pendientes: Cincuentón, Cocota, Despelotarse (sentido 2), Cocador y Cocar. Se conservaron las tres primeras con definiciones directas y cambios de sinónimos o ejemplos en contexto; se excluyeron Cocador y Cocar con evidencia del DLE. También se releyeron Apalancar y Apencar, que ya constaban como revisadas: se actualizaron sus definiciones, sinónimos o ejemplos sin duplicar sus filas en el ledger. En Cincuentón se mantuvo la nota de uso con «Se usa al hablar de manera informal»; en Cocota, «Es una palabra informal» conserva una pista útil sobre el registro. Las notas metalingüísticas de Apalancar, Apencar y Despelotarse se sustituyeron por explicaciones directas.

El DLE marca como desusados los dos sentidos de Cocar y define Cocador por remisión a ese verbo. Por eso se excluyeron ambos IDs y se bloquearon sus rutas globales; no aparecen como activos ni como sinónimos en el runtime. La locución incompleta «a esparragar» sigue excluida como ya estaba documentado en el lote 1.

Runtime sinonimia-v6293: 28.540 ES y 24.568 EN. Ledger: 3.419 revisadas y 28.034 pendientes ES; 3.426 revisadas y 23.090 pendientes EN. El escaneo focal deja 26 definiciones activas ES con «coloquial», todas pendientes, y ninguna EN con «colloquial». Verificaciones: verify-colloquial-batch164.cjs y check-version-bump.js; ambas pasan. Capas editadas: fuentes ES, data.es.2b.js y rebase-merge-09fc.json.

Fuentes: DLE (https://dle.rae.es/apalancar, https://dle.rae.es/apencar, https://dle.rae.es/cincuent%C3%B3n, https://dle.rae.es/cocador, https://dle.rae.es/cocar, https://dle.rae.es/cocota, https://dle.rae.es/despelotarse). Evidencia: scripts/ingest/wip/apply-colloquial-batch164.cjs, repair-colloquial-batch164-overlays.cjs y verify-colloquial-batch164.cjs.

## Revisión priorizada de marcas de uso — 2026-12-02 (lote 167)

Se revisaron cuatro fichas pendientes de español: *Talego*, *Arrequive*, *Atizar* y *Maldita*. Se explicaron directamente sus sentidos, se simplificaron sinónimos y se comprobaron los ejemplos. Se mantuvo una nota de uso en lenguaje sencillo cuando ayudaba a entender el registro. *Asobarcar* se excluyó porque el DLE la marca como desusada y remite a *sobarcar*, que conserva los sentidos sin esa marca; se documentó la evidencia y se retiró su ruta de búsqueda. La ficha excluida no se cuenta como entrada activa revisada.

La compilación del runtime sinonimia-v6294 contiene 28.191 fichas ES y 24.221 EN. La verificación focal confirma definiciones, sinónimos, ejemplos, ausencia de *asobarcar* y de sus rutas, y cobertura completa del runtime en el ledger. Quedan 22 candidatas ES con «coloquial», todas pendientes; no hay candidatas EN con «colloquial». Verificaciones: `node scripts/ingest/wip/verify-colloquial-batch167.cjs` y `node scripts/check-version-bump.js`.

Fuentes: DLE ([*talego*](https://dle.rae.es/talego), [*arrequive*](https://dle.rae.es/arrequive), [*asobarcar*](https://dle.rae.es/asobarcar), [*sobarcar*](https://dle.rae.es/sobarcar), [*atizar*](https://dle.rae.es/atizar), [*maldito*](https://dle.rae.es/maldito)). Evidencia: `scripts/ingest/wip/apply-colloquial-batch167.cjs` y `scripts/ingest/wip/verify-colloquial-batch167.cjs`.

## Registro actual — cierre de candidatas Aromatoterapia–Arrancapinos y Bursitis–Cab (2026-12-02)

Se revisaron 20 fichas por idioma, incluidas sus rutas de búsqueda por sinónimo. En español se excluyeron 29 por desuso, baja frecuencia, especialización, regionalismo, definición errónea o escasa utilidad general; se conservaron nueve y se fusionaron *Aromatoterapia* → *Aromaterapia* y *Arquitectural* → *Arquitectónico*. En inglés se excluyeron 16 por especialización, baja familiaridad, uso regional o rareza, y se conservaron 24.

La compilación sinonimia-v6294 terminó correctamente con 28.191 fichas ES y 24.221 EN. Los 45 IDs excluidos están ausentes de los detalles del runtime; las fichas retenidas y las variantes fusionadas siguen localizables. También se depuraron decisiones heredadas de fusión que apuntaban a fichas inexistentes o excluidas y se trasladaron las rutas dependientes a las fichas canónicas.

El ledger registra 3.470 revisadas y 28.010 pendientes ES, y 3.466 revisadas y 23.111 pendientes EN; permanecen activas 26.969 pendientes ES y 22.203 EN. Próximo cursor: ES *Acataléctico*; EN *Accuse* (ID `accuse-2`). Evidencia: `scripts/ingest/wip/apply-batch167.cjs`, `scripts/ingest/wip/apply-batch168.cjs`, `scripts/ingest/pipeline/decisions/editorial-exclusions-<idioma>.json` y `scripts/ingest/pipeline/decisions/synonym-merges-es.json`.

## Registro actual — cierre de candidatas Acataléctico–Arratonado y Accuse–Apoliticality (2026-12-02)

Se revisaron 20 fichas por idioma, comprobando cada sentido y sus rutas por sinónimos. Se excluyeron 17 IDs ES y 14 EN por especialización, desuso, baja frecuencia, definición incorrecta, regionalismo o vocabulario animal; se conservaron los sentidos actuales y generales restantes. Los rechazos se registraron en las listas globales, y las decisiones con sus motivos quedaron en las exclusiones editoriales.

La compilación sinonimia-v6295 contiene 28.045 fichas ES y 23.990 EN. La verificación focal confirma que los 31 IDs excluidos están ausentes y los nueve sentidos retenidos siguen activos. Ledger: 3.496 revisadas y 27.984 pendientes ES; 3.486 revisadas y 23.091 pendientes EN. Próximo cursor: ES *Arreador*; EN *Archdeacon* (ID `archdeacon-2`). Evidencia: `scripts/ingest/wip/apply-batch169.cjs`.


### 2026-12-02 — auditoría editorial integral, lote 170
- Revisadas 20 fichas españolas (*Arreador–Arreglador*) y 20 inglesas (*Archdeacon–Cachelo*), verificando definiciones y posibles rutas por sinónimo. Se excluyeron 13 IDs por idioma por regionalismo, baja familiaridad, especialización, uso antiguo o definición incorrecta; se conservaron siete sentidos actuales y generales por idioma. La ficha de «arrebozar» se conserva por sus sentidos generales.
- Runtime sinonimia-v6296: 27.784 fichas ES y 23.488 EN. Verificación focal: los 26 IDs excluidos del lote están ausentes; los 14 sentidos retenidos siguen activos y los términos rechazados no quedan como rutas de búsqueda. Ledger: 3.516 revisadas + 27.964 pendientes ES; 3.506 revisadas + 23.071 pendientes EN. Próximo cursor: ES *Arregostarse*; EN *Cachina*.
- Evidencia: `scripts/ingest/wip/apply-batch170.cjs`, `normalize-merge-chains-batch170.cjs` y `editorial-exclusions-<idioma>.json`. Se consolidaron 21 cadenas de fusión ES y 16 EN que impedían compilar; ahora las fusiones no dejan canónicos solapados.


### 2026-12-02 — auditoría editorial integral, lote 171
- Revisadas 20 fichas españolas (*Arregostarse–Arreo*) y 20 inglesas (*Cachina–Cadet*), aplicando los criterios de rareza, desuso, baja familiaridad, regionalismo y especialización, además de revisar definiciones y sentidos. Se excluyeron 11 IDs ES y 14 EN; se conservaron ocho y cinco sentidos generales, y se registró una fusión heredada por idioma: *Arrellanarse* → *Apoltronarse* y *Cadaver* → *Corpse*.
- Se conservó *Cackle* como risa humana y se retiró la acepción y el ejemplo sobre el canto de aves. Se excluyó el sentido británico de recipiente de *Caddy*, pero se mantuvo esa forma como alias del sentido deportivo de *Caddie*.
- Runtime sinonimia-v6299: 27.760 fichas ES y 23.462 EN. Los 25 IDs excluidos no aparecen en los índices; los 13 sentidos retenidos siguen activos y los términos rechazados no tienen rutas activas. Ledger: 3.536 revisadas + 27.944 pendientes ES; 3.526 revisadas + 23.051 pendientes EN. Próximo cursor: ES *Arrepanchigarse*; EN *Cadmic*.
- Evidencia: `scripts/ingest/wip/apply-batch171.cjs`, `repair-batch171-effective-decisions.cjs`, decisiones editoriales y correcciones en `synonym-corrections-en.json`.

### 2026-12-02 — auditoría editorial integral, lote 172
- Revisadas 20 fichas españolas (*Arrepanchigarse–Arribismo*) y 20 inglesas (*Cadmic–Calamitous*), comprobando cada sentido y sus rutas de búsqueda por sinónimo. Se excluyeron 15 IDs ES y 14 EN por rareza, especialización, regionalismo, desuso, forma inválida, sentido mal definido o por ser una forma conjugada; se conservaron cinco sentidos españoles y seis ingleses.
- Se corrigió *Arrepentida*: se retiró la acepción histórica de clausura y se actualizaron la definición, los sinónimos y el ejemplo para el sentido actual. Se conservaron los sentidos vigentes de *Arrepentimiento*, *Arrestado*, *Arriate*, *Arribismo*, *Cadmium*, *Caesarean section*, *Caesium*, *Cairn*, *Cajole* y *Calamitous*.
- Runtime sinonimia-v6300: 27.745 fichas ES y 23.448 EN. Verificación focal: los 29 IDs excluidos no aparecen; las fichas retenidas continúan activas y ninguna de las formas globalmente rechazadas conserva ruta como lema o sinónimo. Próximo cursor: ES *Arriendo*; EN *Calamity* (ID calamity).
- Evidencia: scripts/ingest/wip/apply-batch172.cjs, decisiones en editorial-exclusions-<idioma>.json y listas de rejected-words-<idioma>.txt. Fuentes principales: DLE (arrepanchigarse, arrequintar, arrevesado, arriate); Collins (caducity, cage, cairn).

### 2026-12-02 — auditoría editorial integral, lote 173
- Revisadas 20 fichas españolas (*Arriendo–Arrobadera*) y 20 inglesas (*Calamity–Californium*), consultando cada sentido y sus rutas como lema o sinónimo. Se excluyeron 14 IDs ES y 16 EN por desuso, baja familiaridad, especialización, rareza, acepción animal o definición no verificada; se conservaron cinco fichas ES y tres EN, y se registró una fusión heredada por idioma.
- Se mantuvieron *Arriendo*, *Arrimar*, *Arrinconar* (fusionado con *Acorralar*), *Arritmia*, *Arrítmico* y *Arroba*. En inglés se conservaron *Calamity* (un sentido fusionado con *Cataclysm* y otro activo para angustia profunda), *Calcium* y *Calico* solo como tejido; se excluyó el sentido animal de *Calico*.
- Se retiraron tres alias heredados de *Calciferol* que apuntaban a una ficha excluida. Runtime sinonimia-v6301: 27.731 fichas ES y 23.432 EN. Los 30 IDs excluidos no aparecen; las formas rechazadas no conservan rutas exactas; los sentidos conservados y fusionados siguen localizables. Próximo cursor: ES *Arrobadizo*; EN *Calimocho*. Ledger: 3.576 revisadas ES y 3.566 EN.
- Evidencia: scripts/ingest/wip/apply-batch173.cjs, decisiones editoriales y search-alias-additions-en.json. Fuentes: DLE (arriendo, arrigirse, arrincar, arroaz, arroba); Collins (calamity, calender, calico, calamus).


### 2026-12-02 — auditoría editorial integral, lote 174
- Revisadas 20 fichas españolas (*Arrobadizo–Arrollar*) y 21 inglesas (*Calimocho–Callosity*), verificando sentidos y rutas como lema o sinónimo. Se excluyeron 13 IDs ES y 8 EN por baja familiaridad, especialización, regionalismo o definición incorrecta; se conservaron siete sentidos ES y trece EN.
- Runtime sinonimia-v6302: 27.718 fichas ES y 24.976 EN. Verificación focal: IDs excluidos ausentes, sentidos retenidos activos y rechazos sin rutas exactas; «callosity» ya no figura como ficha ni como sinónimo de «callus». El total global EN (24.976) difiere del lote 173 (23.432) y requiere reconciliar las fusiones previas antes de comparar recuentos. Ledger: 3.596 revisadas / 27.884 pendientes ES; 3.587 revisadas / 22.990 pendientes EN. Próximo cursor: ES «Arrollar»; EN «Callow». Evidencia: scripts/ingest/wip/apply-batch174.cjs.


### 2026-12-02 — auditoría editorial integral, lote 175
- Revisadas 20 fichas españolas (*Arrollar–Arrugia*) y 22 inglesas (*Callow–Camber*), comprobando definiciones y rutas como lema, sinónimo o alias de búsqueda. Se excluyeron 11 IDs ES y 17 EN por desuso, baja familiaridad, especialización, forma no infinitiva, voz animal o definición errónea; se conservaron ocho sentidos ES y cinco EN, y se fusionó «Arropar» con «Arrebujar». Se revisaron conjuntamente los cinco sentidos de «camber».
- Runtime sinonimia-v6303: 27.707 fichas ES y 24.959 EN. Verificación focal: los IDs excluidos no aparecen, las fichas retenidas siguen activas y las formas rechazadas no quedan en índices ni alias; «arropar» permanece buscable como sinónimo de «arrebujar». Collins confirma los sentidos retenidos de *callus* y *calm down*. El total global inglés sigue sin reconciliarse con el lote 173 (23.432 frente a 24.959); queda pendiente restaurar o revisar las fusiones previas. Próximo cursor: ES *Arruinador*; EN *Cambium*. Evidencia: scripts/ingest/wip/apply-batch175.cjs.

### Auditoría editorial integral, lote 176 (2026-12-02)
- Se revisaron las fichas españolas *Arruinador–Articulismo* y las inglesas *Cambium–Camphor*, consultando las definiciones y comprobando también las rutas por lema y por sinónimo. La revisión de rutas añadió *Cantalear*, *Zureo* y las fichas de *mimicry*.
- Se retiraron 15 IDs ES y 13 EN por uso animal, especialización, tecnicismo o baja familiaridad; los motivos por ficha están en `editorial-exclusions-<idioma>.json` y los términos rechazados en `rejected-words-<idioma>.txt`.
- Se conservaron los sentidos generales de «arrullo», «arrullar», *camouflage* y *cameo* relacionados con el cine. Se quitaron los sentidos animales de «arrullo» y *camouflage*. «Arrullar» continúa buscable por «acunar»; *artero*, por «ladino».
- Runtime v6305: 27.693 ES y 24.946 EN. El desfase inglés entre v6301 y v6303 sigue pendiente de reconciliación. Evidencia: `scripts/ingest/wip/apply-batch176.cjs`.

### Auditoría editorial integral, lote 177 (2026-12-02)
- Se revisaron las fichas españolas *Artífice–Artrosis* y las inglesas *Campus–Cane*, comprobando también las rutas por sinónimo. Se excluyeron diez IDs ES y ocho EN por desuso, baja familiaridad, especialización, vocabulario taxonómico, definición errónea o duplicación de sentido. Los motivos por ficha están registrados en `editorial-exclusions-<idioma>.json` y los rechazos globales en `rejected-words-<idioma>.txt`.
- Se simplificaron las definiciones de «artífice», «artificial», «artificio» y «artroscopia», y se corrigió la definición de *cancerous*. Se conservaron términos actuales y útiles de salud, educación y trámites.
- *Candlestick* sigue buscable como sinónimo de *candle holder*; *cane* mantiene sus sentidos generales de bastón y la acepción de tallos vegetales se excluyó. Se retiró la ruta heredada de «artificioso» a «amanerado».
- Runtime v6307: 27.684 ES y 24.938 EN. Evidencia: `scripts/ingest/wip/apply-batch177.cjs`.

### Auditoría editorial integral, lote 178 (2026-12-02)
- Se revisaron las fichas españolas *Artúrico–Asaetear* y las inglesas *Cane toad–Cannonade*, comprobando también las rutas por sinónimo. Se excluyeron 18 IDs ES y 13 EN; los motivos quedaron registrados por ficha y los rechazos globales en sus listas correspondientes.
- Se simplificaron «Arzobispado» y «Arzobispo». Se conservaron los sentidos actuales de *canister*, *cannabis* como droga, *canned*, *cannelloni*, *cannery*, *canning* y *cannon* como arma. Se retiraron sentidos antiguos, especializados, regionales o de animales y plantas.
- Runtime v6308: 27.666 ES y 24.925 EN. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `scripts/ingest/wip/apply-batch178.cjs`.

### Auditoría editorial integral, lote 179 (2026-12-02)
- Se revisaron las fichas españolas *Asaetinado–Ascáride* y las inglesas *Canoeist–Cantilena*, además de la ficha española homónima *Cantilena* hallada al comprobar rutas. Se excluyeron 16 IDs ES y 15 EN; los motivos por ficha y los rechazos globales están registrados en sus archivos correspondientes.
- Se conservaron cinco fichas por idioma. Se simplificó la definición de «asbestosis» y la acepción literaria de *canon*. Se excluyeron acepciones raras, antiguas, técnicas, duplicadas o regionales.
- Runtime v6309: 27.650 ES y 24.910 EN. Las comprobaciones focales confirman IDs excluidos ausentes, fichas retenidas activas y rechazos sin rutas exactas. Sigue pendiente reconciliar el recuento global inglés histórico. Evidencia: `apply-batch179.cjs` y `fix-batch179-crossroute.cjs`.

### Auditoría editorial integral, lote 180 (2026-12-02)
- Se revisaron las fichas españolas *Ascendente–Asediador* y las inglesas *Canton–Capacity*. Se excluyeron 18 IDs ES y 15 EN, con sus motivos registrados por ficha y las formas rechazadas en sus listas. «Aseado» ya estaba fusionada con «pulcro»; se retiró su ruta global sin crear una exclusión para el ID ausente.
- Se conservaron y simplificaron «Ascendiente» y «Ascua». En inglés se conservaron los sentidos generales de *Canvas*, *Canvassing*, *Cap* como límite y *Capacity*.
- Runtime v6310: 27.633 ES y 24.895 EN. La revisión focal confirma las exclusiones y rutas. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `apply-batch180.cjs`.

### Auditoría editorial integral, lote 181 (2026-12-02)
- Se revisaron las fichas españolas *Asediante–Asequibilidad* y las inglesas *Capacity–Capitalization*. Se excluyeron 11 IDs ES y 7 EN; los motivos quedaron registrados por ficha y las formas globalmente rechazadas, en sus listas.
- Se simplificaron definiciones de seguros, trámites y finanzas. Se mantuvieron los sentidos útiles de *capacity* y la locución plural *capital gains*, documentada como término financiero.
- Runtime v6312: 27.622 ES y 24.888 EN. Las comprobaciones focales confirman exclusiones, entradas conservadas y rechazos. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `apply-batch181.cjs`.

### Auditoría editorial integral, lote 182 (2026-12-02)
- Se revisaron las fichas españolas *Asequible–Asestar* y las inglesas *Capitalize–Capuchin monkey*. Se excluyeron 11 IDs ES y 12 EN; los motivos por ficha y las formas rechazadas quedaron registrados.
- Se simplificaron definiciones de accesibilidad, trabajo, comunicación, trámites y salud. Se ajustaron cuatro textos heredados para que las definiciones corregidas de *asertividad*, *capsule*, *captcha* y *captivate* lleguen al runtime.
- Runtime v6314: 27.611 ES y 24.876 EN. La revisión focal confirma exclusiones, entradas conservadas y rechazos sin rutas. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `apply-batch182.cjs` y `fix-batch182-rebase.cjs`.

### Auditoría editorial integral, lote 183 (2026-12-02)
- Se revisaron las fichas españolas *Aseverar–Asimetría* y las inglesas *Capybara–Carambole*. Se excluyeron 6 IDs ES y 15 EN; se conservaron 14 ES y 5 EN. Las tres acepciones de «asilo» se valoraron por separado.
- Se simplificaron entradas legales, financieras, médicas y de trámites. Se aclararon *car alarm*, *car dealership*, *car insurance* y *carafe*.
- Runtime v6315: 27.605 ES y 24.861 EN. Las comprobaciones focales confirman exclusiones, entradas conservadas y rechazos sin rutas. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `apply-batch183.cjs`.

### Auditoría editorial integral, lote 184 (2026-12-02)
- Se revisaron las fichas españolas *Asimétrico–Asistencia técnica* y las inglesas *Caramel–Carcinogen*. Se excluyeron 12 IDs ES y 13 EN; se conservaron ocho ES y siete EN. «Asinino» ya estaba fusionada con «asnal», por lo que se retiró su ruta global sin crear una exclusión para un ID ausente. Se quitó una ficha duplicada de *carbon monoxide detector*.
- Se corrigió «asintomático» y se simplificaron términos de tecnología, salud y seguridad. Se conservó la acepción médica de *carbuncle* y se excluyó la gema mítica.
- Runtime v6317: 27.594 ES y 24.848 EN. Las comprobaciones focales confirman exclusiones, entradas conservadas y rechazos sin rutas. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `apply-batch184.cjs` y `fix-batch184-rebase.cjs`.

### Auditoría editorial integral, lote 185 (2026-12-02)
- Se revisaron las fichas españolas *Asistencial–Asolador* y las inglesas *Carcinogenic–Cardiologist*. Se registraron diez descartes candidatos por idioma y se conservaron diez fichas. En ES, ocho candidatos eran IDs activos y dos formas ya estaban fusionadas. Se retiraron voces antiguas, animales y acepciones técnicas poco conocidas, conservando los sentidos actuales y útiles para salud, trabajo, tecnología y sociedad.
- «Asnada» y «asnino» ya estaban fusionadas con «asnería» y «asnal»; sus formas se añadieron a rechazos sin crear exclusiones para IDs fusionados. Se conservaron los lemas generales *card* y *cardinal* al retirar solo acepciones duplicadas o especializadas.
- Runtime v6318: 27.586 ES y 24.838 EN. Las comprobaciones focales confirman exclusiones ausentes, fichas conservadas activas y rechazos sin rutas exactas. La discrepancia global del recuento inglés sigue pendiente. Evidencia: `apply-batch185.cjs`.

### Auditoría editorial integral, lote 186 (2026-12-02)
- Se revisaron las fichas españolas *Asolar–Aspador* y las inglesas *Cardiologist–Caricature*. Se registraron 12 descartes de formas ES, incluidos tres alias ya fusionados, y 11 exclusiones por ID EN. Se conservaron ocho candidatos ES —siete IDs y «asombrar» como sinónimo válido— y nueve fichas EN.
- Se retiraron voces antiguas, poco conocidas, técnicas o regionales y sentidos duplicados. «Asombrar» se mantiene como sinónimo de «apabullar». Se eliminó *caricatural* como ficha inglesa independiente al comprobar que no estaba fusionada en ese idioma.
- Runtime v6320: 27.577 ES y 24.827 EN. Las comprobaciones focales confirman exclusiones ausentes, entradas conservadas activas y rechazos sin rutas exactas. Evidencia: `apply-batch186.cjs` y `fix-batch186-caricatural.cjs`.

### Auditoría editorial integral, lote 187 (2026-12-02)
- Se revisaron las fichas españolas *Aspar–Aspirador* y las inglesas *Caricaturesque–Carousel*. Se excluyeron 14 IDs ES y 16 EN; «aspaventoso» ya estaba fusionada con «aspaventero». Se conservaron cinco fichas ES y cuatro EN.
- Se retiraron voces desusadas, regionales, poco conocidas o especializadas y entradas duplicadas. Se actualizó *carousel* para eliminar el sentido anticuado de un soporte de diapositivas y conservar sus sentidos actuales.
- Runtime v6321: 27.563 ES y 24.811 EN. Las comprobaciones focales confirman las exclusiones y rutas de rechazo. Evidencia: `apply-batch187.cjs`.

### Auditoría editorial integral, lote 188 (2026-12-02)
- Se revisaron las fichas españolas *Aspirador–Astracán* y las inglesas *Carousel–Carrycot*. Se excluyeron 11 IDs por idioma y se conservaron nueve por idioma. Se retiraron duplicados, formas participiales, voces regionales o antiguas y términos animales, vegetales o técnicos poco conocidos.
- Se mantuvo «aspirador» en su sentido de aparato y se retiró la acepción secundaria. Se corrigió *carrier* para explicar el sentido médico con una persona y se sincronizó el ejemplo con la capa heredada. Collins marca *carrycot* como británico.
- Runtime v6322: 27.552 ES y 24.800 EN. Las comprobaciones focales confirman exclusiones ausentes, lemas conservados activos y correcciones aplicadas. Evidencia: `apply-batch188.cjs`.

### Auditoría editorial integral, lotes 189–190 (2026-12-02)
- Se revisaron 40 fichas por idioma. En el lote 189 se excluyeron 12 IDs ES y 11 EN; en el lote 190, 17 IDs ES y nueve EN. Se conservaron las demás fichas tras valorar cada sentido por separado.
- Se retiraron términos regionales, históricos, poco conocidos y demasiado especializados. «Astrictivo» se separó de la fusión con «astringente» para poder excluir su ficha sin quitar la forma aceptada. Se corrigió la definición y el ejemplo de *caseworker*.
- Runtime v6323: 27.524 ES y 24.780 EN. Las comprobaciones focales confirman exclusiones ausentes, entradas conservadas activas y rechazos sin rutas exactas. Evidencia: `apply-batch189.cjs`, `fix-batch189-astrictivo-merge.cjs` y `apply-batch190.cjs`.

### Auditoría editorial integral, lote 191 (2026-12-02)
- Se revisaron las fichas españolas *Atacable–Atamán* y las inglesas *Cassock–Casuistry*. Se excluyeron 18 IDs ES y 11 EN; se conservaron dos fichas ES y nueve EN.
- Se retiraron voces regionales, antiguas y especializadas. Se corrigieron *caste*, *castle* y *cast off* para conservar sus usos actuales y explicar el phrasal verb en infinitivo.
- Runtime v6324: 27.506 ES y 24.769 EN. Las comprobaciones focales confirman exclusiones ausentes, entradas conservadas activas y correcciones aplicadas. Evidencia: `apply-batch191.cjs`.
### 2026-12-02 — auditoría editorial integral, lote 192
- Revisadas 20 fichas españolas (*Atancar–Atascadero*) y 20 inglesas (*Cataclysm–Catch*). Se excluyeron 14 IDs ES y 11 EN; se conservaron seis fichas ES y nueve EN.
- Se retiraron voces desusadas, regionales, poco conocidas o especializadas. «Atañer» sigue disponible como sinónimo de «incumbir» y «atarear» conserva una ficha para su sentido vigente.
- Runtime sinonimia-v6325: 27.492 ES y 24.758 EN. Verificación focal: IDs excluidos ausentes, entradas conservadas activas y palabras rechazadas sin rutas exactas.
- Ledger: 3.959 revisadas + 27.522 pendientes ES; 3.951 revisadas + 22.626 pendientes EN. Próximo cursor: ES *Atascar*; EN *Catch*. Evidencia: `scripts/ingest/wip/apply-batch192.cjs`, `verify-batch192.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 193
- Revisadas 20 fichas españolas (*Atascar–Atendible*) y 20 inglesas (*Catch–Catfishing*). Se excluyeron 10 IDs ES y 13 EN; se conservaron diez fichas ES y siete EN.
- Se retiraron voces regionales, desusadas, poco conocidas o especializadas y dos entradas duplicadas. Se deshicieron las fusiones que mantenían «atemorizador» y «atenacear» disponibles como sinónimos de otras palabras.
- Runtime sinonimia-v6326: 27.484 ES y 24.745 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos activos y rechazos sin rutas exactas ni alias residuales.
- Ledger: 3.979 revisadas + 27.502 pendientes ES; 3.971 revisadas + 22.606 pendientes EN. Próximo cursor: ES *Atenebrarse*; EN *Cathartic*. Evidencia: `scripts/ingest/wip/apply-batch193.cjs`, `verify-batch193.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 194
- Revisadas 20 fichas españolas (*Atenebrarse–Aterrerar*) y 20 inglesas (*Cathartic–Cattle pasture*). Se excluyeron 12 IDs ES y 14 EN; se conservaron ocho fichas ES y seis EN.
- Se retiraron voces poco conocidas, desusadas o técnicas y acepciones legales que dependen de la jurisdicción. Se mantuvieron los términos médicos actuales de uso relevante y los lemas comunes.
- Runtime sinonimia-v6327: 27.472 ES y 24.731 EN. Verificación focal: IDs excluidos ausentes, lemas conservados activos y palabras rechazadas sin rutas exactas.
- Ledger: 3.999 revisadas + 27.482 pendientes ES; 3.991 revisadas + 22.586 pendientes EN. Próximo cursor: ES *Aterronar*; EN *Cattle rustling*. Evidencia: `scripts/ingest/wip/apply-batch194.cjs`, `verify-batch194.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 195
- Revisadas 20 fichas españolas (*Aterronar–Atisbador*) y 20 inglesas (*Cattle rustling–Causeway*). Se excluyeron 12 IDs ES y 13 EN; se conservaron ocho fichas ES y siete EN.
- Se retiraron voces raras, regionales, animales específicas o duplicadas y una expresión con definición incorrecta. Se mantuvieron «atigrado» como adjetivo descriptivo y el sentido distinto de *cause* como factor contribuyente.
- Runtime sinonimia-v6328: 27.460 ES y 24.718 EN. Verificación focal: IDs excluidos ausentes, lemas conservados activos y palabras rechazadas sin rutas exactas.
- Ledger: 4.019 revisadas + 27.462 pendientes ES; 4.011 revisadas + 22.566 pendientes EN. Próximo cursor: ES *Atisbadura*; EN *Causidic*. Evidencia: `scripts/ingest/wip/apply-batch195.cjs`, `verify-batch195.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 196
- Revisadas 20 fichas españolas (*Atisbadura–Atomizar*) y 20 inglesas (*Causidic–Cavity*). Se excluyeron 10 IDs ES y nueve EN; se conservaron diez fichas por idioma.
- Se retiraron voces antiguas, poco conocidas, agrarias o filosóficas y entradas duplicadas o técnicas. Se corrigieron fusiones heredadas que ocultaban «atolondrar» tras «atarantar» y mantenían «atochal» y «atocinar» como alias; «atomizador» conserva su ruta como sinónimo de «pulverizador».
- Runtime sinonimia-v6329: 27.453 ES y 24.709 EN. Verificación focal: exclusiones y alias rechazados ausentes, lemas conservados activos y ruta de «atomizador» disponible.
- Ledger: 4.039 revisadas + 27.442 pendientes ES; 4.031 revisadas + 22.546 pendientes EN. Próximo cursor: ES *átomo*; EN *Cavity* (sentido dental). Evidencia: `scripts/ingest/wip/apply-batch196.cjs`, `verify-batch196.cjs`, exclusiones por ID, fusiones y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 197
- Revisadas 20 fichas españolas (*átomo–Atortolar*) y 20 inglesas (*Cavity–Celestial*). Se excluyeron 13 IDs ES y 11 EN; se conservaron siete fichas ES y nueve EN.
- Se retiraron voces regionales, animales específicas, desusadas o técnicas y una entrada duplicada. Se separó «átono» de «atónico» para retirar el alias prosódico especializado sin quitar el lema vigente.
- Runtime sinonimia-v6330: 27.441 ES y 24.698 EN. Verificación focal: exclusiones ausentes, lemas conservados activos, rechazos sin rutas exactas y alias de «átono» retirado.
- Ledger: 4.059 revisadas + 27.422 pendientes ES; 4.051 revisadas + 22.526 pendientes EN. Próximo cursor: ES *Atortujar*; EN *celestine*. Evidencia: `scripts/ingest/wip/apply-batch197.cjs`, `verify-batch197.cjs`, exclusiones por ID, fusión y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 198
- Revisadas 20 fichas españolas (*Atortujar–Atrasar*) y 20 inglesas (*Celestine–Cemetery*). Se excluyeron 11 IDs ES y ocho EN; se conservaron nueve fichas ES y doce EN.
- Se retiraron voces poco conocidas, técnicas, animales específicas o con definiciones erróneas. Se mantuvo *celluloid* por su uso vigente para referirse al cine, aunque el material sea histórico.
- Runtime sinonimia-v6331: 27.430 ES y 24.690 EN. Verificación focal: IDs excluidos ausentes, lemas conservados activos y palabras rechazadas sin rutas exactas.
- Ledger: 4.079 revisadas + 27.402 pendientes ES; 4.071 revisadas + 22.506 pendientes EN. Próximo cursor: ES *Atravesado*; EN *cenacle*. Evidencia: `scripts/ingest/wip/apply-batch198.cjs`, `verify-batch198.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 199
- Revisadas 20 fichas españolas (*Atravesado–Atronador*) y 20 inglesas (*Cenacle–Census*). Se excluyeron 11 IDs ES y 13 EN; se conservaron nueve ES y siete EN.
- Se retiraron voces desusadas, regionales, poco conocidas o especializadas y duplicados. Se quitó una regla de búsqueda que seguía apuntando a «censurable», porque estaba excluida; «blameable» permanece rechazado y sin ruta.
- Runtime sinonimia-v6332: 27.419 ES y 24.677 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos activos y rechazos sin rutas como lema, sinónimo o alias.
- Ledger: 4.099 revisadas + 27.382 pendientes ES; 4.091 revisadas + 22.486 pendientes EN. Próximo cursor: ES *Atronadura*; EN *centaur*. Evidencia: `apply-batch199.cjs`, `fix-batch199-search-alias.cjs`, `verify-batch199.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 200
- Revisadas 20 fichas españolas (*Atronadura–Audiófono*) y 20 inglesas (*Centaur–Centurion*). Se excluyeron 10 IDs ES y siete EN; se conservaron diez fichas ES y trece EN.
- Se retiraron voces pesqueras específicas, formas desusadas, términos técnicos o animales y duplicados. Se conservó «aturdir» como sinónimo de «atontar»; se retiró la fusión del duplicado *centenary-100th-anniversary*.
- Runtime sinonimia-v6333: 27.409 ES y 24.671 EN. Verificación focal: exclusiones ausentes, rutas rechazadas ausentes también entre sinónimos, entradas conservadas activas y «Celsius» retirado de las rutas.
- Ledger: 4.119 revisadas + 27.362 pendientes ES; 4.111 revisadas + 22.466 pendientes EN. Próximo cursor: ES *Audiometría*; EN *century*. Evidencia: `scripts/ingest/wip/apply-batch200.cjs`, `verify-batch200.cjs`, exclusiones por ID, fusión y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 201
- Revisadas 20 fichas españolas (*Audiometría–Aunar*) y 20 inglesas (*century–certified translation*). Se excluyeron 10 IDs ES y 10 EN; se conservaron diez fichas en cada idioma.
- Se retiraron términos médicos, geológicos, históricos y técnicos poco conocidos, una forma con definición discordante, un alias redundante y documentos limitados a jurisdicciones concretas. «Augurar» y «aullante» se conservan como sinónimos de entradas vigentes.
- Evidencia: `scripts/ingest/wip/apply-batch201.cjs`; comprobación conjunta final en `verify-batch201-202.cjs`.
### 2026-12-02 — auditoría editorial integral, lote 202
- Revisadas 20 fichas españolas (*Aúpa–Austrino*) y 20 inglesas (*cerulean–chain*). Se excluyeron 12 IDs ES y 13 EN; se conservaron ocho ES y siete EN.
- Se retiraron voces poéticas, históricas, regionales, especializadas y derivadas de nombres propios, además de entradas duplicadas o con definiciones erróneas. Runtime final sinonimia-v6334: 27.389 ES y 24.648 EN; las exclusiones no aparecen como lema, sinónimo ni alias de búsqueda y las entradas conservadas siguen accesibles.
- Ledger: 4.159 revisadas + 27.322 pendientes ES; 4.151 revisadas + 22.426 pendientes EN. Próximo cursor: ES *Austro*; EN *chain* (ID `chain-2`). Evidencia: `scripts/ingest/wip/apply-batch202.cjs`, `verify-batch201-202.cjs`, exclusiones por ID, retirada de alias y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lotes 203–212
- Revisadas 200 fichas por idioma: 90 exclusiones ES y 87 EN; se conservaron 110 ES y 113 EN. Se descartaron voces raras, regionales, desusadas, especializadas, nombres de animales o plantas, duplicados y definiciones incorrectas. Se conservó *autofoco* como sinónimo de «autoenfoque» y se retiró «azadada» de las fusiones tras excluirla.
- Runtime sinonimia-v6335: 27.304 ES y 24.559 EN. Verificación focal: exclusiones ausentes por ID, lemas retenidos accesibles y términos excluidos sin ruta de búsqueda.
- Ledger: 4.359 revisadas + 27.122 pendientes ES; 4.351 revisadas + 22.226 pendientes EN. Próximo cursor: ES *Azagaya*; EN *chisel*. Evidencia: `apply-batch203.cjs` a `apply-batch212.cjs`, `verify-batch203-210.cjs` y `verify-batch211-212.cjs`; exclusiones por ID, fusiones y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 213
- Revisadas 20 fichas españolas (*Azagaya–Azotaina*) y 20 inglesas (*chisel–cholera*). Se excluyeron 13 IDs ES y tres EN; se conservaron siete ES y 17 EN.
- Se retiraron voces poco conocidas, desusadas, regionales o muy especializadas; también dos alias poco usuales fusionados con «ácimo» y «latón», y una ficha duplicada de *choking*. Se conservaron las acepciones actuales de *chivalry* y *chlorinate*.
- Runtime sinonimia-v6336: 27.293 ES y 24.556 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas de búsqueda.
- Ledger: 4.379 revisadas + 27.102 pendientes ES; 4.371 revisadas + 22.206 pendientes EN. Próximo cursor: ES *Azotazo*; EN *choleric*. Evidencia: `scripts/ingest/wip/apply-batch213.cjs`, `verify-batch213.cjs`, exclusiones por ID, retirada de alias y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 214
- Revisadas 20 fichas españolas (*Azotazo–Azulón*) y 20 inglesas (*choleric–chromolithography*). Se excluyeron siete IDs ES y nueve EN; se conservaron 13 ES y 11 EN.
- Se retiraron términos técnicos poco conocidos, dos fichas duplicadas, la forma verbal *chosen*, una definición incorrecta de *Christianize* y el adjetivo «azulgrana», derivado del nombre de un club. Se conservaron las dos acepciones actuales de «azucarillo» y el color «azulón».
- Runtime sinonimia-v6337: 27.286 ES y 24.547 EN. Verificación focal: exclusiones ausentes, lemas retenidos accesibles y términos rechazados sin rutas de búsqueda.
- Ledger: 4.399 revisadas + 27.082 pendientes ES; 4.391 revisadas + 22.186 pendientes EN. Próximo cursor: ES *Azumbre*; EN *Chromosomal*. Evidencia: `scripts/ingest/wip/apply-batch214.cjs`, `verify-batch214.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lotes 215–216
- Revisadas 40 fichas por idioma: 28 exclusiones ES y 20 EN; se conservaron 12 ES y 20 EN. Se retiraron voces obsoletas, regionales, zoológicas, mitológicas y técnicas; también entradas inválidas, duplicadas y nombres propios o de marca.
- Runtime sinonimia-v6338: 27.259 ES y 24.527 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas de búsqueda.
- Ledger: 4.439 revisadas + 27.042 pendientes ES; 4.431 revisadas + 22.146 pendientes EN. Próximo cursor: ES *Bachillerato*; EN *Cinephile*. Evidencia: `scripts/ingest/wip/apply-batch215.cjs`, `apply-batch216.cjs`, `verify-batch215.cjs` y `verify-batch216.cjs`; exclusiones por ID, retirada de alias y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lotes 217–218
- Revisadas 40 fichas por idioma: 25 exclusiones ES y 12 EN; se conservaron 15 ES y 28 EN. Se retiraron voces desusadas, regionales, poco conocidas o especializadas, duplicados y términos ligados a sistemas nacionales. Se eliminó además *circumcised* como forma verbal conjugada que aparecía entre los sinónimos.
- Runtime sinonimia-v6339: 27.236 ES y 24.515 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles, palabras rechazadas sin rutas y forma *circumcised* sin ruta.
- Ledger: 4.479 revisadas + 27.002 pendientes ES; 4.471 revisadas + 22.106 pendientes EN. Próximo cursor: ES *Bajete*; EN *Civil code*. Evidencia: `scripts/ingest/wip/apply-batch217.cjs`, `apply-batch218.cjs`, `verify-batch217.cjs` y `verify-batch218.cjs`; retirada del alias de búsqueda heredado de «bajel», exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 219
- Revisadas 20 fichas por idioma: 9 exclusiones ES y 5 EN; se conservaron 11 ES y 15 EN. Se retiraron voces desusadas, regionales o poco conocidas y términos legales especializados o específicos de una jurisdicción; también tres fichas duplicadas en inglés.
- Runtime sinonimia-v6340: 27.228 ES y 24.510 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles, voces rechazadas sin rutas y «baladro» ya no disponible como alias de «clamor».
- Ledger: 4.499 revisadas + 26.982 pendientes ES; 4.491 revisadas + 22.086 pendientes EN. Próximo cursor: ES «Balanza comercial»; EN «clamorous». Evidencia: `scripts/ingest/wip/apply-batch219.cjs`, `verify-batch219.cjs`, exclusiones por ID, retirada del alias y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 220
- Revisadas 20 fichas por idioma: 7 exclusiones ES y 7 EN; se conservaron 13 en cada idioma. Se retiraron voces técnicas, poco conocidas o de uso limitado, una palabra con definición discordante, un regionalismo uruguayo, un término británico ligado a Burdeos, un nombre de una congregación religiosa y formas duplicadas o conjugadas.
- Runtime sinonimia-v6341: 27.221 ES y 24.503 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas.
- Ledger: 4.519 revisadas + 26.962 pendientes ES; 4.511 revisadas + 22.066 pendientes EN. Próximo cursor: ES «Baldío»; EN «clash». Evidencia: `scripts/ingest/wip/apply-batch220.cjs`, `verify-batch220.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 221
- Revisadas 20 fichas por idioma: 12 exclusiones ES y 8 EN; se conservaron ocho ES y doce EN. Se retiraron una definición limitada a un sentido poco familiar, voces rurales o desusadas, términos técnicos o regionales, nombres de animales, un legalismo estadounidense, voces poco conocidas, duplicados y una acepción verbal poco usual.
- Runtime sinonimia-v6342: 27.210 ES y 24.495 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles, voces rechazadas sin rutas y fusión heredada de «ballestada» con «ballestazo» retirada.
- Ledger: 4.539 revisadas + 26.942 pendientes ES; 4.531 revisadas + 22.046 pendientes EN. Próximo cursor: ES «Balotar»; EN «Cleaning». Evidencia: `scripts/ingest/wip/apply-batch221.cjs`, `verify-batch221.cjs`, retirada de fusión, exclusiones por ID y listas de rechazo. Fuentes: DLE, Collins y DGT.
### 2026-12-02 — auditoría editorial integral, lote 222
- Revisadas 20 fichas por idioma: 14 exclusiones ES y 9 EN; se conservaron seis ES y once EN. Se retiraron voces poco conocidas, términos rurales, históricos o especializados, variantes duplicadas y una forma verbal conjugada.
- Runtime sinonimia-v6343: 27.198 ES y 24.487 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles, rechazos sin rutas, fusiones entre términos excluidos retiradas y alias duplicado de «clear» desconectado.
- Ledger: 4.559 revisadas + 26.922 pendientes ES; 4.551 revisadas + 22.026 pendientes EN. Próximo cursor: ES «Bancal»; EN «Clergy». Evidencia: `scripts/ingest/wip/apply-batch222.cjs`, `verify-batch222.cjs`, ajustes de fusiones, exclusiones por ID y listas de rechazo. Fuentes: DLE.
### 2026-12-02 — auditoría editorial integral, lote 223
- Revisadas 20 fichas por idioma: 11 exclusiones ES y 10 EN; se conservaron nueve ES y diez EN. Se retiraron términos financieros o agrícolas poco familiares, voces desusadas, regionalismos, tauromaquia, duplicados y términos religiosos o náuticos especializados. Se excluyó además una definición incorrecta de *clerk*.
- Runtime sinonimia-v6344: 27.187 ES y 24.477 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas.
- Ledger: 4.579 revisadas + 26.902 pendientes ES; 4.571 revisadas + 22.006 pendientes EN. Próximo cursor: ES «Bandoneón»; EN «Climb». Evidencia: `scripts/ingest/wip/apply-batch223.cjs`, `verify-batch223.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 224
- Revisadas 20 fichas por idioma: 12 exclusiones ES y 7 EN; se conservaron ocho ES y trece EN. Se retiraron voces antiguas, regionales o especializadas, una definición botánica incorrecta y un nombre de planta, además de entradas duplicadas o de baja familiaridad.
- Runtime sinonimia-v6345: 27.175 ES y 24.470 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; las fichas duplicadas de «cloaca», «cloakroom», «clog» y «close» no invalidan los lemas conservados.
- Ledger: 4.599 revisadas + 26.882 pendientes ES; 4.591 revisadas + 21.986 pendientes EN. Próximo cursor: ES «Baqueteado»; EN «Close protection officer». Evidencia: `scripts/ingest/wip/apply-batch224.cjs`, `verify-batch224.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE, FundéuRAE, ASALE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 225
- Revisadas 20 fichas por idioma: 11 exclusiones ES y 8 EN; se conservaron nueve ES y doce EN. Se retiraron voces anticuadas, regionales o técnicas, un término agrícola poco familiar, un nombre de planta y fichas redundantes.
- Runtime sinonimia-v6346: 27.164 ES y 24.462 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.619 revisadas + 26.862 pendientes ES; 4.611 revisadas + 21.966 pendientes EN. Próximo cursor: ES «Barbecho»; EN «club». Evidencia: `scripts/ingest/wip/apply-batch225.cjs`, `verify-batch225.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE, DEM y Collins.
### 2026-12-02 — auditoría editorial integral, lote 226
- Revisadas 20 fichas por idioma: 16 exclusiones ES y 10 EN; se conservaron cuatro ES y diez EN. Se retiraron voces raras o poco conocidas, términos técnicos o históricos, formaciones no asentadas y entradas redundantes.
- Runtime sinonimia-v6347: 27.148 ES y 24.452 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se conservó «clubbing» en su sentido común de salir a clubes.
- Ledger: 4.639 revisadas + 26.842 pendientes ES; 4.631 revisadas + 21.946 pendientes EN. Próximo cursor: ES «Barceño»; EN «Co-administrator». Evidencia: `scripts/ingest/wip/apply-batch226.cjs`, `verify-batch226.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 227
- Revisadas 20 fichas por idioma: 15 exclusiones ES y 6 EN; se conservaron cinco ES y catorce EN. Se retiraron voces regionales, antiguas y especializadas, nombres de animales y duplicados.
- Runtime sinonimia-v6348: 27.133 ES y 24.446 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.659 revisadas + 26.822 pendientes ES; 4.651 revisadas + 21.926 pendientes EN. Próximo cursor: ES «Barnizador»; EN «CO2 fire extinguisher». Evidencia: `scripts/ingest/wip/apply-batch227.cjs`, `verify-batch227.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 228
- Revisadas 20 fichas por idioma: 14 exclusiones ES y 12 EN; se conservaron seis ES y ocho EN. Se retiraron voces regionales, históricas y técnicas, términos poco conocidos, una forma de animal y entradas duplicadas o mal escritas.
- Runtime sinonimia-v6349: 27.119 ES y 24.435 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se desconectó una fusión duplicada y se trasladó la búsqueda «Curdling» a la ficha general retenida de «coagulation».
- Ledger: 4.679 revisadas + 26.802 pendientes ES; 4.671 revisadas + 21.906 pendientes EN. Próximo cursor: ES «Barredor»; EN «coast». Evidencia: `scripts/ingest/wip/apply-batch228.cjs`, `verify-batch228.cjs`, ajustes de alias y fusión, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 229
- Revisadas 20 fichas por idioma: 10 exclusiones ES y 8 EN; se conservaron diez ES y doce EN. Se retiraron términos poco frecuentes, regionales o especializados, voces animales, una definición inexacta y duplicados.
- Runtime sinonimia-v6353: 27.110 ES y 24.427 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se retiró la fusión de «barreno» con «barrena».
- Ledger: 4.699 revisadas + 26.782 pendientes ES; 4.691 revisadas + 21.886 pendientes EN. Próximo cursor: ES «Barro»; EN «Cobbler». Evidencia: `scripts/ingest/wip/apply-batch229.cjs`, `verify-batch229.cjs`, ajuste de fusión, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-02 — auditoría editorial integral, lote 230
- Revisadas 20 fichas por idioma: 10 exclusiones ES y 7 EN; se conservaron diez ES y trece EN. Se retiraron voces poco conocidas o especializadas, un término regional, un nombre de animal, una ficha con sentidos mezclados y duplicados.
- Runtime sinonimia-v6353: 27.100 ES y 24.420 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se conservó «cob» en sus sentidos de mazorca y olote.
- Ledger: 4.719 revisadas + 26.762 pendientes ES; 4.711 revisadas + 21.866 pendientes EN. Próximo cursor: ES «Basidiomiceto»; EN «Codable». Evidencia: `scripts/ingest/wip/apply-batch230.cjs`, `verify-batch230.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 231
- Revisadas 20 fichas por idioma: 14 exclusiones ES y 10 EN; se conservaron seis ES y diez EN. Se retiraron voces antiguas, históricas, especializadas o poco conocidas, una criatura mitológica y una ficha con definición en inglés dentro del diccionario español.
- Runtime sinonimia-v6353: 27.089 ES y 24.410 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se separaron los alias fusionados «bastardilla» y «bastear» de «cursiva» y «hilvanar».
- Ledger: 4.739 revisadas + 26.742 pendientes ES; 4.731 revisadas + 21.846 pendientes EN. Próximo cursor: ES «Batahola»; EN «coffee cultivation». Evidencia: `scripts/ingest/wip/apply-batch231.cjs`, `verify-batch231.cjs`, ajuste de fusiones, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 232
- Revisadas 20 fichas por idioma: 14 exclusiones ES y 10 EN; se conservaron seis ES y diez EN. Se retiraron voces poco conocidas o especializadas, caza y términos animales, duplicados, una definición errónea y una frase legal dependiente de cada jurisdicción.
- Runtime sinonimia-v6353: 27.076 ES y 24.400 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se separó «baturrillo» del alias fusionado y se mantuvo «batiburrillo».
- Ledger: 4.759 revisadas + 26.722 pendientes ES; 4.751 revisadas + 21.826 pendientes EN. Próximo cursor: ES «Baula»; EN «coheir». Evidencia: `scripts/ingest/wip/apply-batch232.cjs`, `verify-batch232.cjs`, ajuste de fusión, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 233
- Revisadas 20 fichas por idioma: 10 exclusiones ES y 10 EN; se conservaron diez por idioma. Se retiraron nombres de animales, regionalismos, voces históricas, términos técnicos poco conocidos, duplicados y definiciones engañosas.
- Runtime sinonimia-v6354: 27.066 ES y 24.390 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se retiró el alias heredado «carnal knowledge» de la ficha excluida «coitus».
- Ledger: 4.779 revisadas + 26.702 pendientes ES; 4.771 revisadas + 21.806 pendientes EN. Próximo cursor: ES «Beatitud»; EN «Coldness». Evidencia: `scripts/ingest/wip/apply-batch233.cjs`, `verify-batch233.cjs`, ajuste de alias, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 234
- Revisadas 20 fichas por idioma: 16 exclusiones ES y 7 EN; se conservaron cuatro ES y trece EN. Se retiraron voces poco conocidas o regionales, nombres de animales y derivados de nombres propios, y sentidos técnicos o poco transparentes.
- Runtime sinonimia-v6355: 27.051 ES y 24.383 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se desprendió «befa» de la fusión de sinónimos de «escarnio».
- Ledger: 4.799 revisadas + 26.682 pendientes ES; 4.791 revisadas + 21.786 pendientes EN. Próximo cursor: ES «Bejín»; EN «Collect». Evidencia: `scripts/ingest/wip/apply-batch234.cjs`, `verify-batch234.cjs`, fusión de sinónimos, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 235
- Revisadas 20 fichas por idioma: 13 exclusiones ES y 7 EN; se conservaron siete ES y trece EN. Se retiraron voces marcadas como cultas o regionales, términos de especialidad y una definición que no coincide con la consulta del DLE.
- Runtime sinonimia-v6356: 27.038 ES y 24.376 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.819 revisadas + 26.662 pendientes ES; 4.811 revisadas + 21.766 pendientes EN. Próximo cursor: ES «Benedictino»; EN «Collegiate Church». Evidencia: `scripts/ingest/wip/apply-batch235.cjs`, `verify-batch235.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 236
- Revisadas 20 fichas por idioma: 15 exclusiones ES y 8 EN; se conservaron cinco ES y doce EN. Se retiraron voces desusadas, religiosas o especializadas, duplicados con definición incorrecta y formas señaladas como raras u obsoletas.
- Runtime sinonimia-v6357: 27.023 ES y 24.368 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.839 revisadas + 26.642 pendientes ES; 4.831 revisadas + 21.746 pendientes EN. Próximo cursor: ES «Berilo»; EN «Colonoscopy». Evidencia: `scripts/ingest/wip/apply-batch236.cjs`, `verify-batch236.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 237
- Revisadas 20 fichas por idioma: 13 exclusiones ES y 7 EN; se conservaron siete ES y trece EN. Se retiraron voces regionales o poco frecuentes, dos definiciones incorrectas y términos técnicos, botánicos o químicos.
- Runtime sinonimia-v6358: 27.010 ES y 24.361 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se retiraron «bermejizo», «colophony» y «colossus» como sinónimos de otras fichas. «Besamanos» se conserva.
- Ledger: 4.859 revisadas + 26.622 pendientes ES; 4.851 revisadas + 21.726 pendientes EN. Próximo cursor: ES «Besamanos»; EN «combative». Evidencia: `scripts/ingest/wip/apply-batch237.cjs`, `verify-batch237.cjs`, correcciones de sinónimos, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 238
- Revisadas 20 fichas por idioma: 11 exclusiones ES y 5 EN; se conservaron nueve ES y quince EN. Se retiraron voces regionales, históricas o desusadas, términos culturales poco conocidos, un alias derivado y una acepción con definición errónea.
- Runtime sinonimia-v6359: 27.000 ES y 24.356 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; se separó «besuqueador» del alias fusionado de «besucón». Se excluyó solo la acepción errónea de «combined» y siguen accesibles sus sentidos generales.
- Ledger: 4.879 revisadas + 26.602 pendientes ES; 4.871 revisadas + 21.706 pendientes EN. Próximo cursor: ES «Bianual»; EN «Commander». Evidencia: `scripts/ingest/wip/apply-batch238.cjs`, `verify-batch238.cjs`, corrección de sinónimo, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 239
- Revisadas 20 fichas españolas: 15 exclusiones y cinco conservadas. Revisadas 21 fichas inglesas: 12 exclusiones y nueve conservadas; se incorporó una ficha soviética histórica duplicada de «Commissariat» para que el lema no siguiera activo.
- Se retiraron voces desusadas, términos animales, nombres propios con definición incorrecta, palabras poco conocidas y especializadas, duplicados y una definición legal engañosa. Se conservaron palabras generales actuales aunque tengan uso académico o administrativo cuando son comprensibles.
- Runtime sinonimia-v6361: 26.985 ES y 24.345 EN. Verificación focal: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; las tarjetas válidas de «commend» y «commendable» permanecen.
- Ledger: 4.899 revisadas + 26.582 pendientes ES; 4.892 revisadas + 21.685 pendientes EN. Próximo cursor: ES «Bicefalia»; EN «Commission». Evidencia: `scripts/ingest/wip/apply-batch239.cjs`, `apply-batch239-extra.cjs`, `verify-batch239.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 240
- Revisadas 20 fichas por idioma: 11 exclusiones ES y cinco EN; se conservaron nueve ES y quince EN. Se retiraron voces antiguas, nombres de animales, términos poco conocidos de agricultura y artes gráficas, duplicados históricos y palabras especializadas poco frecuentes.
- Runtime sinonimia-v6362: 26.974 ES y 24.340 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.919 revisadas + 26.562 pendientes ES; 4.912 revisadas + 21.665 pendientes EN. Próximo cursor: ES «Bieldo»; EN «Community». Evidencia: `scripts/ingest/wip/apply-batch240.cjs`, `verify-batch240.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 241
- Revisadas 20 fichas por idioma: 11 exclusiones ES y siete EN; se conservaron nueve ES y trece EN. Se retiraron voces poco conocidas o históricas, un nombre regional, una planta, conceptos legales locales, duplicados y definiciones incorrectas. Se separó «bieldo» de la fusión que lo mantenía como alias de «bielda».
- Runtime sinonimia-v6363: 26.964 ES y 24.334 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.939 revisadas + 26.542 pendientes ES; 4.932 revisadas + 21.645 pendientes EN. Próximo cursor: ES «Bifocal»; EN «Compelling». Evidencia: `scripts/ingest/wip/apply-batch241.cjs`, `verify-batch241.cjs`, corrección de fusión, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 242
- Revisadas 20 fichas por idioma: 12 exclusiones ES y siete EN; se conservaron ocho ES y trece EN. Se retiraron voces poco conocidas o históricas, un tecnicismo fonético, términos locales o legales, duplicados y definiciones engañosas; se desprendió «billalda» de la fusión de «billarda».
- Runtime sinonimia-v6364: 26.953 ES y 24.328 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.959 revisadas + 26.522 pendientes ES; 4.952 revisadas + 21.625 pendientes EN. Próximo cursor: ES «Billamarquín»; EN «Complacent». Evidencia: `scripts/ingest/wip/apply-batch242.cjs`, `verify-batch242.cjs`, corrección de fusión, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 243
- Revisadas 20 fichas por idioma: 13 exclusiones ES y seis EN; se conservaron siete ES y catorce EN. Se retiraron herramientas o juegos regionales, voces rurales poco conocidas, términos científicos especializados, una fracción numérica y acepciones legales o arcaicas.
- Runtime sinonimia-v6365: 26.940 ES y 24.322 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 4.979 revisadas + 26.502 pendientes ES; 4.972 revisadas + 21.605 pendientes EN. Próximo cursor: ES «Biocombustible»; EN «Complimentary». Evidencia: `scripts/ingest/wip/apply-batch243.cjs`, `verify-batch243.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 244
- Revisadas 20 fichas por idioma: 12 exclusiones ES y 12 EN; se conservaron ocho por idioma. Se retiraron términos científicos de especialidad poco conocidos, entradas duplicadas, una voz literaria rara, una definición incorrecta y un cargo dependiente de jurisdicciones concretas. Se excluyó solo la ficha errónea «comprehensive-2»; el sentido válido de «comprehensive» sigue disponible.
- Runtime sinonimia-v6366: 26.928 ES y 24.310 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y rutas rechazadas ausentes, con excepción de la ruta válida del lema «comprehensive».
- Ledger: 4.999 revisadas + 26.482 pendientes ES; 4.992 revisadas + 21.585 pendientes EN. Próximo cursor: ES «Biomecánico»; EN «Compulsive». Evidencia: `scripts/ingest/wip/apply-batch244.cjs`, `verify-batch244.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 245
- Revisadas 20 fichas españolas: siete exclusiones y trece conservadas. Revisadas 21 fichas inglesas: nueve exclusiones y doce conservadas; se incorporó la segunda acepción poco conocida de «concavity» para retirar todas sus rutas.
- Se retiraron términos científicos especializados o poco conocidos, una definición pseudocientífica engañosa, una acepción médica imprecisa, palabras antiguas y tarjetas duplicadas. Se conservaron entradas útiles de salud y tecnología.
- Runtime sinonimia-v6367: 26.921 ES y 24.301 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.019 revisadas + 26.462 pendientes ES; 5.013 revisadas + 21.564 pendientes EN. Próximo cursor: ES «Birlador»; EN «Concealable». Evidencia: `scripts/ingest/wip/apply-batch245.cjs`, `apply-batch245-extra.cjs`, `verify-batch245.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 246
- Revisadas 20 fichas por idioma: 14 exclusiones ES y nueve EN; se conservaron seis ES y once EN. Se retiraron voces regionales, históricas o poco conocidas, términos especializados, duplicados, dos acepciones literarias o legales y sentidos no generales.
- Runtime sinonimia-v6368: 26.907 ES y 24.292 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.039 revisadas + 26.442 pendientes ES; 5.033 revisadas + 21.544 pendientes EN. Próximo cursor: ES «Biselar»; EN «Conceptuality». Evidencia: `scripts/ingest/wip/apply-batch246.cjs`, `verify-batch246.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 247
- Revisadas 20 fichas españolas: 11 exclusiones y nueve conservadas. Revisadas 21 fichas inglesas: diez exclusiones y once conservadas; se retiraron ambas acepciones poco frecuentes de «concordant».
- Se excluyeron voces técnicas, regionales o antiguas, nombres científicos poco conocidos, acepciones históricas, duplicados y términos legales o específicos de un campo. Se mantuvieron términos actuales de orientación sexual, calendario y mediación.
- Runtime sinonimia-v6369: 26.897 ES y 24.283 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.059 revisadas + 26.422 pendientes ES; 5.054 revisadas + 21.523 pendientes EN. Próximo cursor: ES «Bizarrear»; EN «Concrete». Evidencia: `scripts/ingest/wip/apply-batch247.cjs`, `apply-batch247-extra.cjs`, `verify-batch247.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 248
- Revisadas 20 fichas por idioma: 13 exclusiones ES y 11 EN; se conservaron siete ES y nueve EN. Se retiraron una marca comercial, variantes regionales, palabras antiguas o poco usadas, duplicados, términos técnicos y sentidos legales propios de una jurisdicción.
- Runtime sinonimia-v6370: 26.885 ES y 24.272 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.079 revisadas + 26.402 pendientes ES; 5.074 revisadas + 21.503 pendientes EN. Próximo cursor: ES «Blanducho»; EN «Condottiere». Evidencia: `scripts/ingest/wip/apply-batch248.cjs`, `verify-batch248.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 249
- Revisadas 20 fichas por idioma: 13 exclusiones ES y seis EN; se conservaron siete ES y catorce EN. Se retiraron voces antiguas, tecnicismos médicos y biológicos, acepciones regionales y una entrada duplicada.
- Runtime sinonimia-v6371: 26.872 ES y 24.266 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.099 revisadas + 26.382 pendientes ES; 5.094 revisadas + 21.483 pendientes EN. Próximo cursor: ES «Blindado»; EN «Confidence». Evidencia: `scripts/ingest/wip/apply-batch249.cjs`, `verify-batch249.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 250
- Revisadas 20 fichas por idioma: nueve exclusiones ES y siete EN; se conservaron once ES y trece EN. Se retiraron una marca, vocabulario antiguo o regional, términos especializados y tarjetas duplicadas. «Blindado» se excluyó solo en su acepción histórica de barco; se mantuvo el adjetivo de uso general.
- Runtime sinonimia-v6372: 26.864 ES y 24.259 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; permanece la ruta adjetival válida de «blindado».
- Ledger: 5.119 revisadas + 26.362 pendientes ES; 5.114 revisadas + 21.463 pendientes EN. Próximo cursor: ES «Bobinar»; EN «Confluent». Evidencia: `scripts/ingest/wip/apply-batch250.cjs`, `verify-batch250.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 251
- Revisadas 20 fichas por idioma: ocho exclusiones ES y once EN; se conservaron doce ES y nueve EN. Se retiraron voces especializadas, poco frecuentes o regionales y duplicados; «bobinar» se mantuvo como infinitivo.
- Runtime sinonimia-v6373: 26.856 ES y 24.248 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.139 revisadas + 26.342 pendientes ES; 5.134 revisadas + 21.443 pendientes EN. Próximo cursor: ES «Bochar»; EN «Conglomerate». Evidencia: `scripts/ingest/wip/apply-batch251.cjs`, `verify-batch251.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 252
- Revisadas 20 fichas por idioma: diez exclusiones ES y once EN; se conservaron diez ES y nueve EN. Se retiraron voces regionales, poco conocidas o especializadas y términos ligados principalmente a una institución nacional.
- Runtime sinonimia-v6374: 26.846 ES y 24.237 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.159 revisadas + 26.322 pendientes ES; 5.154 revisadas + 21.423 pendientes EN. Próximo cursor: ES «Body»; EN «Connect». Evidencia: `scripts/ingest/wip/apply-batch252.cjs`, `verify-batch252.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 253
- Revisadas 20 fichas por idioma: doce exclusiones ES y nueve EN; se conservaron ocho ES y once EN. Se retiraron voces antiguas, regionales, especializadas y fichas duplicadas.
- Runtime sinonimia-v6375: 26.834 ES y 24.229 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; las otras acepciones de «bolillo» siguen pendientes de revisión.
- Ledger: 5.179 revisadas + 26.302 pendientes ES; 5.174 revisadas + 21.403 pendientes EN. Próximo cursor: ES «bolillo» (acepción de encaje); EN «consecrate». Evidencia: `scripts/ingest/wip/apply-batch253.cjs`, `verify-batch253.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 254
- Revisadas 20 fichas por idioma: trece exclusiones ES y ocho EN; se conservaron siete ES y doce EN. Se retiraron voces obsoletas, regionales, especializadas y duplicadas; las cinco acepciones de «bolillo» quedaron excluidas.
- Runtime sinonimia-v6376: 26.821 ES y 24.221 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.199 revisadas + 26.282 pendientes ES; 5.194 revisadas + 21.383 pendientes EN. Próximo cursor: ES «Bombasí»; EN «Consignor». Evidencia: `scripts/ingest/wip/apply-batch254.cjs`, `verify-batch254.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 255
- Revisadas 20 fichas por idioma: once exclusiones ES y siete EN; se conservaron nueve ES y trece EN. Se retiraron vocabulario poco conocido, regional o institucional, una definición defectuosa y una forma verbal conjugada.
- Runtime sinonimia-v6377: 26.810 ES y 24.214 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; la ficha válida «constituent» sigue pendiente.
- Ledger: 5.219 revisadas + 26.262 pendientes ES; 5.214 revisadas + 21.363 pendientes EN. Próximo cursor: ES «Boquear»; EN «Constituent» (acepción adjetival válida). Evidencia: `scripts/ingest/wip/apply-batch255.cjs`, `verify-batch255.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 256
- Revisadas 20 fichas por idioma: once exclusiones ES y doce EN; se conservaron nueve ES y ocho EN. Se retiraron voces poco conocidas o especializadas, duplicados y definiciones ligadas a procedimientos jurídicos de una jurisdicción.
- Runtime sinonimia-v6378: 26.801 ES y 24.202 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.239 revisadas + 26.242 pendientes ES; 5.234 revisadas + 21.343 pendientes EN. Próximo cursor: ES «Borbollonear»; EN «Consubstantiate». Evidencia: `scripts/ingest/wip/apply-batch256.cjs`, `verify-batch256.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 257
- Revisadas 20 fichas por idioma: diecisiete exclusiones ES y seis EN; se conservaron tres ES y catorce EN. Se retiraron voces antiguas, poco conocidas, especializadas y derivadas de nombres propios.
- Runtime sinonimia-v6379: 26.785 ES y 24.197 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.259 revisadas + 26.222 pendientes ES; 5.254 revisadas + 21.323 pendientes EN. Próximo cursor: ES «Borlón»; EN «Containable». Evidencia: `scripts/ingest/wip/apply-batch257.cjs`, `verify-batch257.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 258
- Revisadas 20 fichas por idioma: trece exclusiones ES y nueve EN; se conservaron siete ES y once EN. Se retiraron voces regionales, poco conocidas o antiguas y acepciones legales o duplicadas.
- Runtime sinonimia-v6380: 26.772 ES y 24.188 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas; la acepción de «borracha» como recipiente no dejó una ruta alternativa.
- Ledger: 5.279 revisadas + 26.202 pendientes ES; 5.274 revisadas + 21.303 pendientes EN. Próximo cursor: ES «Borriqueta»; EN «Continental». Evidencia: `scripts/ingest/wip/apply-batch258.cjs`, `verify-batch258.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 259
- Revisadas 20 fichas por idioma: once exclusiones ES y ocho EN; se conservaron nueve ES y doce EN. Se retiraron términos rurales, zoológicos, regionales, poco conocidos y entradas jurídicas imprecisas.
- Runtime sinonimia-v6381: 26.762 ES y 24.180 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.299 revisadas + 26.182 pendientes ES; 5.294 revisadas + 21.283 pendientes EN. Próximo cursor: ES «Bostezar»; EN «Contractile». Evidencia: `scripts/ingest/wip/apply-batch259.cjs`, `verify-batch259.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 260
- Revisadas 20 fichas por idioma: trece exclusiones ES y once EN; se conservaron siete ES y nueve EN. Se retiraron voces regionales, especializadas y poco usadas, además de entradas duplicadas.
- Runtime sinonimia-v6382: 26.749 ES y 24.169 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.319 revisadas + 26.162 pendientes ES; 5.314 revisadas + 21.263 pendientes EN. Próximo cursor: ES «Botón de hombre caído»; EN «Contribution base». Evidencia: `scripts/ingest/wip/apply-batch260.cjs`, `verify-batch260.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 261
- Revisadas 20 fichas por idioma: quince exclusiones ES y ocho EN; se conservaron cinco ES y doce EN. Se retiraron voces de oficios, pesca, ganadería y rangos históricos, además de términos jurídicos localizados.
- Runtime sinonimia-v6383: 26.734 ES y 24.161 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.339 revisadas + 26.142 pendientes ES; 5.334 revisadas + 21.243 pendientes EN. Próximo cursor: ES «Bracamarte»; EN «Convention». Evidencia: `scripts/ingest/wip/apply-batch261.cjs`, `verify-batch261.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 262
- Revisadas 20 fichas por idioma: dieciséis exclusiones ES y ocho EN; se conservaron cuatro ES y doce EN. Se retiraron términos históricos, especializados, poco conocidos y derivados de animales o contextos culturales específicos.
- Runtime sinonimia-v6384: 26.719 ES y 24.154 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.359 revisadas + 26.122 pendientes ES; 5.354 revisadas + 21.223 pendientes EN. Próximo cursor: ES «Brancal»; EN «Convoluted». Evidencia: `scripts/ingest/wip/apply-batch262.cjs`, `verify-batch262.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 263
- Revisadas 20 fichas por idioma: ocho exclusiones ES y ocho EN; se conservaron doce ES y doce EN. Se retiraron términos históricos, técnicos, zoológicos y duplicados; «bravío» se mantuvo por su sentido general de “fiero o indómito”.
- Runtime sinonimia-v6385: 26.711 ES y 24.146 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.379 revisadas + 26.102 pendientes ES; 5.374 revisadas + 21.203 pendientes EN. Próximo cursor: ES «Brazado»; EN «Cooperage». Evidencia: `scripts/ingest/wip/apply-batch263.cjs`, `verify-batch263.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 264
- Revisadas 20 fichas por idioma: quince exclusiones ES y trece EN; se conservaron cinco ES y siete EN. Se retiraron voces históricas, oficios especializados, plantas, animales y términos financieros locales.
- Runtime sinonimia-v6386: 26.697 ES y 24.133 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.399 revisadas + 26.082 pendientes ES; 5.394 revisadas + 21.183 pendientes EN. Próximo cursor: ES «Brillantez»; EN «Coprophagous». Evidencia: `scripts/ingest/wip/apply-batch264.cjs`, `verify-batch264.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 265
- Revisadas 20 fichas por idioma: trece exclusiones ES y catorce EN; se conservaron siete ES y seis EN. Se retiraron términos poco conocidos, regionales, zoológicos o botánicos y entradas duplicadas.
- Runtime sinonimia-v6387: 26.685 ES y 24.119 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.419 revisadas + 26.062 pendientes ES; 5.414 revisadas + 21.163 pendientes EN. Próximo cursor: ES «Brochazo»; EN «Corkscrew» (acepción de rizo). Evidencia: `scripts/ingest/wip/apply-batch265.cjs`, `verify-batch265.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 266
- Revisadas 20 fichas por idioma: diez exclusiones ES y ocho EN; se conservaron diez ES y doce EN. Se retiraron términos médicos raros, botánicos, figurados y entradas duplicadas; se conservaron términos médicos reconocibles.
- Runtime sinonimia-v6388: 26.675 ES y 24.111 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.439 revisadas + 26.042 pendientes ES; 5.434 revisadas + 21.143 pendientes EN. Próximo cursor: ES «Bronquial»; EN «Corporeal». Evidencia: `scripts/ingest/wip/apply-batch266.cjs`, `verify-batch266.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 267
- Revisadas 20 fichas por idioma: catorce exclusiones ES y nueve EN; se conservaron seis ES y once EN. Se retiraron voces obsoletas, técnicas, erróneas o poco conocidas y duplicados.
- Runtime sinonimia-v6389: 26.661 ES y 24.102 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.459 revisadas + 26.022 pendientes ES; 5.454 revisadas + 21.123 pendientes EN. Próximo cursor: ES «Brujulear»; EN «Corrosive» (sentido figurado). Evidencia: `scripts/ingest/wip/apply-batch267.cjs`, `verify-batch267.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 268
- Revisadas 20 fichas por idioma: once exclusiones ES y ocho EN; se conservaron nueve ES y doce EN. Se retiraron voces antiguas, poco usadas, especializadas y una definición vaga; se preservaron las acepciones actuales y claras.
- Runtime sinonimia-v6390: 26.651 ES y 24.094 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.479 revisadas + 26.002 pendientes ES; 5.474 revisadas + 21.103 pendientes EN. Próximo cursor: ES «Buceador»; EN «Cosmographic». Evidencia: `scripts/ingest/wip/apply-batch268.cjs`, `verify-batch268.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 269
- Revisadas 20 fichas por idioma: doce exclusiones ES y siete EN; se conservaron ocho ES y trece EN. Se retiraron voces regionales, animales, acepciones culinarias locales y términos académicos o institucionales poco conocidos.
- Runtime sinonimia-v6391: 26.639 ES y 24.087 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.499 revisadas + 25.982 pendientes ES; 5.494 revisadas + 21.083 pendientes EN. Próximo cursor: ES «Bufido»; EN «Cough syrup». Evidencia: `scripts/ingest/wip/apply-batch269.cjs`, `verify-batch269.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 270
- Revisadas 20 fichas por idioma: trece exclusiones ES y nueve EN; se conservaron siete ES y once EN. Se retiraron voces históricas, especializadas, ofensivas o duplicadas; se mantuvieron las palabras corrientes.
- Runtime sinonimia-v6392: 26.628 ES y 24.078 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.519 revisadas + 25.962 pendientes ES; 5.514 revisadas + 21.063 pendientes EN. Próximo cursor: ES «Bula»; EN «Counterguard». Evidencia: `scripts/ingest/wip/apply-batch270.cjs`, `verify-batch270.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 271
- Revisadas 20 fichas por idioma: nueve exclusiones ES y ocho EN; se conservaron once ES y doce EN. Se retiraron voces históricas, especializadas, regionales o de baja frecuencia y duplicados.
- Runtime sinonimia-v6393: 26.619 ES y 24.070 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.539 revisadas + 25.942 pendientes ES; 5.534 revisadas + 21.043 pendientes EN. Próximo cursor: ES «Burbujear»; EN «Countersink». Evidencia: `scripts/ingest/wip/apply-batch271.cjs`, `verify-batch271.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 272
- Revisadas 20 fichas por idioma: diez exclusiones ES y siete EN; se conservaron diez ES y trece EN. Se retiraron voces regionales, históricas, especializadas, poco conocidas, una forma verbal no infinitiva y una ficha duplicada.
- Runtime sinonimia-v6394: 26.610 ES y 24.063 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.559 revisadas + 25.922 pendientes ES; 5.554 revisadas + 21.023 pendientes EN. Próximo cursor: ES «Burócrata»; EN «Coupling». Evidencia: `scripts/ingest/wip/apply-batch272.cjs`, `verify-batch272.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 273
- Revisadas 20 fichas por idioma: quince exclusiones ES y seis EN; se conservaron cinco ES y catorce EN. Se retiraron voces regionales, en desuso, poco conocidas, duplicados y una marca; se conservaron términos actuales y especializados reconocibles.
- Runtime sinonimia-v6395: 26.596 ES y 24.057 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.579 revisadas + 25.902 pendientes ES; 5.574 revisadas + 21.003 pendientes EN. Próximo cursor: ES «Butaque»; EN «Courtship». Evidencia: `scripts/ingest/wip/apply-batch273.cjs`, `verify-batch273.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 274
- Revisadas 20 fichas por idioma: once exclusiones ES y siete EN; se conservaron nueve ES y trece EN. Se retiraron voces en desuso, históricas, regionales, poco conocidas, zoológicas especializadas y duplicadas.
- Runtime sinonimia-v6396: 26.585 ES y 24.050 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.599 revisadas + 25.882 pendientes ES; 5.594 revisadas + 20.983 pendientes EN. Próximo cursor: ES «Caballeriza»; EN «Cowbell». Evidencia: `scripts/ingest/wip/apply-batch274.cjs`, `verify-batch274.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 275
- Revisadas 20 fichas por idioma: nueve exclusiones ES y diez EN; se conservaron once ES y diez EN. Se retiraron voces regionales, en desuso, técnicas o poco conocidas, duplicados y nombres de animales; se conservaron los sentidos verbales generales.
- Runtime sinonimia-v6397: 26.577 ES y 24.040 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.619 revisadas + 25.862 pendientes ES; 5.614 revisadas + 20.963 pendientes EN. Próximo cursor: ES «Cabezonada»; EN «Crack». Evidencia: `scripts/ingest/wip/apply-batch275.cjs`, `verify-batch275.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 276
- Revisadas 20 fichas por idioma: trece exclusiones ES y ocho EN; se conservaron siete ES y doce EN. Se retiraron voces regionales, en desuso, especializadas, duplicadas y formas verbales no infinitivas; se conservaron los lemas generales válidos.
- Runtime sinonimia-v6398: 26.565 ES y 24.032 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.639 revisadas + 25.842 pendientes ES; 5.634 revisadas + 20.943 pendientes EN. Próximo cursor: ES «Cabrío»; EN «Crankshaft». Evidencia: `scripts/ingest/wip/apply-batch276.cjs`, `verify-batch276.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 277
- Revisadas 20 fichas por idioma: trece exclusiones ES y cinco EN; se conservaron siete ES y quince EN. Se retiraron voces regionales, especializadas, poco conocidas, duplicadas y animales; se conservaron los sentidos actuales y generales.
- Runtime sinonimia-v6399: 26.554 ES y 24.027 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles y términos rechazados sin rutas activas.
- Ledger: 5.659 revisadas + 25.822 pendientes ES; 5.654 revisadas + 20.923 pendientes EN. Próximo cursor: ES «Cacharpa»; EN «Create mess or tangles». Evidencia: `scripts/ingest/wip/apply-batch277.cjs`, `verify-batch277.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 278
- Revisadas 20 fichas por idioma: nueve exclusiones ES y cuatro EN; se conservaron once ES y dieciséis EN. Se retiraron voces regionales, en desuso, poco conocidas, duplicadas y formas no infinitivas; se conservaron los términos financieros actuales, incluido el sentido válido de «credit».
- Runtime sinonimia-v6401: 26.546 ES y 24.023 EN. Verificación focal correcta: IDs excluidos ausentes, IDs y lemas retenidos activos y términos rechazados sin rutas activas.
- Ledger: 5.679 revisadas + 25.802 pendientes ES; 5.674 revisadas + 20.903 pendientes EN. Próximo cursor: ES «Cachivache»; EN «Cremation». Evidencia: `scripts/ingest/wip/apply-batch278.cjs`, `verify-batch278.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 279
- Revisadas 20 fichas por idioma: ocho exclusiones ES y siete EN; se conservaron doce ES y trece EN. Se retiraron voces poco conocidas, regionales, especializadas, duplicadas y formas plurales no lemáticas; se conservaron los sentidos generales vigentes.
- Runtime sinonimia-v6403: 26.539 ES y 24.016 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.699 revisadas + 25.782 pendientes ES; 5.694 revisadas + 20.883 pendientes EN. Próximo cursor: ES «Cadañego»; EN «Criminologist». Evidencia: `scripts/ingest/wip/apply-batch279.cjs`, `verify-batch279.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 280
- Revisadas 20 fichas por idioma: doce exclusiones ES y tres EN; se conservaron ocho ES y diecisiete EN. Se retiraron voces regionales, en desuso, especializadas, poco conocidas y una definición legal errónea; se conservaron los términos comunes y las acepciones actuales.
- Runtime sinonimia-v6404: 26.527 ES y 24.013 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.719 revisadas + 25.762 pendientes ES; 5.714 revisadas + 20.863 pendientes EN. Próximo cursor: ES «Caficultura»; EN «Criss-cross». Evidencia: `scripts/ingest/wip/apply-batch280.cjs`, `verify-batch280.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 281
- Revisadas 20 fichas por idioma: doce exclusiones ES y cinco EN; se conservaron ocho ES y quince EN. Se retiraron voces regionales, históricas, especializadas, poco conocidas y gentilicios; se conservaron los términos financieros y políticos actuales.
- Runtime sinonimia-v6405: 26.515 ES y 24.008 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.739 revisadas + 25.742 pendientes ES; 5.734 revisadas + 20.843 pendientes EN. Próximo cursor: ES «Cajetilla»; EN «Crook». Evidencia: `scripts/ingest/wip/apply-batch281.cjs`, `verify-batch281.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 282
- Revisadas 20 fichas por idioma: doce exclusiones ES y cinco EN; se conservaron ocho ES y quince EN. Se retiraron voces botánicas, técnicas, regionales o poco frecuentes; se conservaron los sentidos generales vigentes de palabras con otros sentidos especializados.
- Runtime sinonimia-v6406: 26.503 ES y 24.003 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.759 revisadas + 25.722 pendientes ES; 5.754 revisadas + 20.823 pendientes EN. Próximo cursor: ES «Calafetear»; EN «Cross». Evidencia: `scripts/ingest/wip/apply-batch282.cjs`, `verify-batch282.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 283
- Revisadas 20 fichas por idioma: quince exclusiones ES y siete EN; se conservaron cinco ES y trece EN. Se retiraron voces históricas, marítimas, regionales, especializadas y poco conocidas; se conservaron los términos actuales de uso general.
- Runtime sinonimia-v6407: 26.489 ES y 23.996 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.779 revisadas + 25.702 pendientes ES; 5.774 revisadas + 20.803 pendientes EN. Próximo cursor: ES «Cálceo»; EN «Crossed». Evidencia: `scripts/ingest/wip/apply-batch283.cjs`, `verify-batch283.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 284
- Revisadas 20 fichas por idioma: doce exclusiones ES y seis EN; se conservaron ocho ES y catorce EN. Se retiraron voces antiguas, químicas, geológicas, artesanales, regionales y formas no infinitivas; se conservaron los términos actuales y claros.
- Runtime sinonimia-v6408: 26.477 ES y 23.990 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.799 revisadas + 25.702 pendientes ES; 5.794 revisadas + 20.783 pendientes EN. Próximo cursor: ES «Calderero»; EN «Crowd». Evidencia: `scripts/ingest/wip/apply-batch284.cjs`, `verify-batch284.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 285
- Revisadas 20 fichas por idioma: once exclusiones ES y cuatro EN; se conservaron nueve ES y dieciséis EN. Se retiraron voces regionales, históricas, especializadas y derivadas de nombres propios; se conservaron los oficios y términos generales actuales.
- Runtime sinonimia-v6409: 26.466 ES y 23.986 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.819 revisadas + 25.682 pendientes ES; 5.814 revisadas + 20.763 pendientes EN. Próximo cursor: ES «Calibre»; EN «Crude». Evidencia: `scripts/ingest/wip/apply-batch285.cjs`, `verify-batch285.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 286
- Revisadas 20 fichas por idioma: cinco exclusiones ES y siete EN; se conservaron quince ES y trece EN. Se retiraron voces geológicas, literarias, técnicas, ofensivas, duplicadas y formas no infinitivas; se conservaron los sentidos generales vigentes.
- Runtime sinonimia-v6410: 26.461 ES y 23.979 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.839 revisadas + 25.662 pendientes ES; 5.834 revisadas + 20.743 pendientes EN. Próximo cursor: ES «Caligráfico»; EN «Crumble». Evidencia: `scripts/ingest/wip/apply-batch286.cjs`, `verify-batch286.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 287
- Revisadas 20 fichas por idioma: nueve exclusiones ES y tres EN; se conservaron once ES y diecisiete EN. Se retiraron voces regionales, poco frecuentes y en desuso, además de formas no infinitivas; se conservaron los sentidos generales vigentes.
- Runtime sinonimia-v6411: 26.452 ES y 23.976 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.859 revisadas + 25.642 pendientes ES; 5.854 revisadas + 20.723 pendientes EN. Próximo cursor: ES «Callosidad»; EN «Crusade». Evidencia: `scripts/ingest/wip/apply-batch287.cjs`, `verify-batch287.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 288
- Revisadas 20 fichas por idioma: trece exclusiones ES y seis EN; se conservaron siete ES y catorce EN. Se retiraron voces regionales, antiguas, químicas o poco conocidas, duplicados y formas verbales no infinitivas; se conservaron los sentidos generales vigentes.
- Runtime sinonimia-v6412: 26.440 ES y 23.970 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.879 revisadas + 25.622 pendientes ES; 5.874 revisadas + 20.703 pendientes EN. Próximo cursor: ES «Calumnioso»; EN «Crust». Evidencia: `scripts/ingest/wip/apply-batch288.cjs`, `verify-batch288.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 289
- Revisadas 20 fichas por idioma: catorce exclusiones ES y ocho EN; se conservaron seis ES y doce EN. Se retiraron voces regionales, insultos, derivados de nombres propios y términos médicos o científicos poco conocidos; se conservaron los términos actuales de uso general.
- Runtime sinonimia-v6413: 26.427 ES y 23.962 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.899 revisadas + 25.602 pendientes ES; 5.894 revisadas + 20.683 pendientes EN. Próximo cursor: ES «Camandulero»; EN «Crystallize». Evidencia: `scripts/ingest/wip/apply-batch289.cjs`, `verify-batch289.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 290
- Revisadas 20 fichas por idioma: once exclusiones ES y nueve EN; se conservaron nueve ES y once EN. Se retiraron voces regionales, religiosas, ofensivas, animales y términos científicos poco conocidos; se conservaron los términos financieros, tecnológicos y matemáticos vigentes.
- Runtime sinonimia-v6414: 26.417 ES y 23.953 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.919 revisadas + 25.582 pendientes ES; 5.914 revisadas + 20.663 pendientes EN. Próximo cursor: ES «Cambaleo»; EN «Cubicle». Evidencia: `scripts/ingest/wip/apply-batch290.cjs`, `verify-batch290.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 291
- Revisadas 20 fichas por idioma: catorce exclusiones ES y nueve EN; se conservaron seis ES y once EN. Se retiraron voces regionales, históricas, religiosas, zoológicas, anatómicas y formas poco conocidas; se conservaron los sentidos generales actuales.
- Runtime sinonimia-v6415: 26.404 ES y 23.944 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.939 revisadas + 25.562 pendientes ES; 5.934 revisadas + 20.643 pendientes EN. Próximo cursor: ES «Caminador»; EN «Cuff». Evidencia: `scripts/ingest/wip/apply-batch291.cjs`, `verify-batch291.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 292
- Revisadas 20 fichas por idioma: ocho exclusiones ES y diez EN; se conservaron doce ES y diez EN. Se retiraron voces regionales o antiguas y acepciones técnicas o poco conocidas; se conservaron los sentidos generales vigentes.
- Runtime sinonimia-v6416: 26.396 ES y 23.934 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.959 revisadas + 25.522 pendientes ES; 5.954 revisadas + 20.623 pendientes EN. Próximo cursor: ES «Campanil»; EN «Cultivator». Evidencia: `scripts/ingest/wip/apply-batch292.cjs`, `verify-batch292.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 293
- Revisadas 20 fichas por idioma: doce exclusiones ES y doce EN; se conservaron ocho ES y ocho EN. Se retiraron voces regionales, poco frecuentes, especializadas, duplicadas y definiciones incorrectas; se conservaron los sentidos actuales de uso general.
- Runtime sinonimia-v6417: 26.384 ES y 23.922 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.979 revisadas + 25.502 pendientes ES; 5.974 revisadas + 20.603 pendientes EN. Próximo cursor: ES «Cancela»; EN «Cumbersome». Evidencia: `scripts/ingest/wip/apply-batch293.cjs`, `verify-batch293.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 294
- Revisadas 20 fichas ES: doce exclusiones y ocho conservadas; revisadas 22 EN: catorce exclusiones y ocho conservadas. Se retiraron voces regionales, poco frecuentes, especializadas, históricas y duplicadas; se conservaron términos generales vigentes. Se añadieron dos acepciones pendientes de «cupel» al lote para retirar todas sus rutas activas.
- Runtime sinonimia-v6419: 26.373 ES y 23.908 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 5.999 revisadas + 25.482 pendientes ES; 5.996 revisadas + 20.581 pendientes EN. Próximo cursor: ES «Candajón»; EN «Cupola». Evidencia: `scripts/ingest/wip/apply-batch294.cjs`, `verify-batch294.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 295
- Revisadas 20 fichas por idioma: diez exclusiones ES y trece EN; se conservaron diez ES y siete EN. Se retiraron voces regionales, obsoletas, históricas, especializadas y poco conocidas; se conservaron las palabras generales vigentes.
- Runtime sinonimia-v6420: 26.363 ES y 23.895 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.019 revisadas + 25.462 pendientes ES; 6.016 revisadas + 20.561 pendientes EN. Próximo cursor: ES «Caniche»; EN «Currant». Evidencia: `scripts/ingest/wip/apply-batch295.cjs`, `verify-batch295.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 296
- Revisadas 20 fichas por idioma: catorce exclusiones ES y ocho EN; se conservaron seis ES y doce EN. Se retiraron voces regionales, animales y plantas, términos obsoletos, técnicos, históricos o duplicados; se conservaron las palabras actuales de uso general.
- Runtime sinonimia-v6421: 26.350 ES y 23.887 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas. Se admite «current meter» como sinónimo válido de *galvanometer* aunque se retiró la ficha regional de ese nombre.
- Ledger: 6.039 revisadas + 25.442 pendientes ES; 6.036 revisadas + 20.541 pendientes EN. Próximo cursor: ES «Cansera»; EN «Cursive». Evidencia: `scripts/ingest/wip/apply-batch296.cjs`, `verify-batch296.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 297
- Revisadas 20 fichas por idioma: catorce exclusiones ES y nueve EN; se conservaron seis ES y once EN. Se retiraron voces regionales, poco frecuentes, históricas o especializadas; se conservaron palabras y acepciones actuales de uso general.
- Runtime sinonimia-v6422: 26.337 ES y 23.878 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6059 revisadas + 25.422 pendientes ES; 6056 revisadas + 20.521 pendientes EN. Próximo cursor: ES «Cantimplora»; EN «custodial». Evidencia: `scripts/ingest/wip/apply-batch297.cjs`, `verify-batch297.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 298
- Revisadas 20 fichas por idioma: nueve exclusiones ES y cuatro EN; se conservaron once ES y dieciséis EN. Se retiraron voces regionales, históricas, especializadas y una ficha con sentidos mezclados; se mantuvieron las acepciones actuales de *cut-throat* reconocidas en Collins.
- Runtime sinonimia-v6423: 26.328 ES y 23.874 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6079 revisadas + 25.402 pendientes ES; 6076 revisadas + 20.501 pendientes EN. Próximo cursor: ES «Cañamelar»; EN «cutter». Evidencia: `scripts/ingest/wip/apply-batch298.cjs`, `verify-batch298.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 299
- Revisadas 20 fichas por idioma: diecisiete exclusiones ES y seis EN; se conservaron tres ES y catorce EN. Se retiraron voces regionales o antiguas, nombres de plantas, acepciones militares especializadas y definiciones incorrectas; se conservaron sentidos corrientes y acepciones inglesas confirmadas en Collins.
- Runtime sinonimia-v6424: 26.311 ES y 23.869 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6099 revisadas + 25.382 pendientes ES; 6096 revisadas + 20.481 pendientes EN. Próximo cursor: ES «caoba»; EN «Cyclohexane». Evidencia: `scripts/ingest/wip/apply-batch299.cjs`, `verify-batch299.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 300
- Revisadas 20 fichas por idioma: ocho exclusiones ES y once EN; se conservaron doce ES y nueve EN. Se retiraron voces regionales, plantas, sentidos históricos o especializados y una definición incorrecta; se conservaron términos generales y materiales vigentes.
- Runtime sinonimia-v6425: 26.303 ES y 23.858 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas. «Caoba» sigue buscable por los sentidos de madera y color conservados.
- Ledger: 6119 revisadas + 25.362 pendientes ES; 6116 revisadas + 20.461 pendientes EN. Próximo cursor: ES «Capisayo»; EN «Cystitis». Evidencia: `scripts/ingest/wip/apply-batch300.cjs`, `verify-batch300.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 301
- Revisadas 20 fichas por idioma: nueve exclusiones ES y catorce EN; se conservaron once ES y seis EN. Se retiraron voces antiguas, regionales, derivadas de nombres propios y acepciones médicas o lingüísticas muy especializadas; se conservaron conceptos financieros y sanitarios actuales.
- Runtime sinonimia-v6426: 26.294 ES y 23.844 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6139 revisadas + 25.342 pendientes ES; 6136 revisadas + 20.441 pendientes EN. Próximo cursor: ES «capotar»; EN «Dadaism». Evidencia: `scripts/ingest/wip/apply-batch301.cjs`, `verify-batch301.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 302
- Revisadas 20 fichas por idioma: quince exclusiones ES y once EN; se conservaron cinco ES y nueve EN. Se retiraron voces regionales, desusadas, poco conocidas, vocabulario de animales y plantas fuera del alcance, conceptos históricos obsoletos y sentidos especializados; se conservaron acepciones actuales y generales, incluidas las tipográficas de *dagger*.
- Runtime sinonimia-v6427: 26.280 ES y 23.833 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.159 revisadas + 25.322 pendientes ES; 6.156 revisadas + 20.421 pendientes EN. Próximo cursor: ES «Cárabe»; EN «dam» (sentido de madre de un animal). Evidencia: `scripts/ingest/wip/apply-batch302.cjs`, `verify-batch302.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 303
- Revisadas 20 fichas por idioma: diecisiete exclusiones ES y once EN; se conservaron tres ES y nueve EN. Se retiraron voces raras o regionales, acepciones de animales, vocabulario histórico y términos especializados; se conservaron conceptos generales vigentes y la tela de damasco de uso actual.
- Runtime sinonimia-v6428: 26.263 ES y 23.822 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.179 revisadas + 25.302 pendientes ES; 6.176 revisadas + 20.401 pendientes EN. Próximo cursor: ES «Caramida»; EN «dance party». Evidencia: `scripts/ingest/wip/apply-batch303.cjs`, `verify-batch303.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 304
- Revisadas 20 fichas por idioma: quince exclusiones ES y diez EN; se conservaron cinco ES y diez EN. Se retiraron voces regionales, formas desusadas o poco conocidas, términos de naturaleza fuera del alcance, sentidos antiguos y fichas duplicadas; se conservaron vocabulario de alimentación, seguridad, tecnología y datos de uso actual.
- Runtime sinonimia-v6429: 26.250 ES y 23.812 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas. La ficha duplicada de *dark mode* se retiró y queda la entrada vigente.
- Ledger: 6.199 revisadas + 25.282 pendientes ES; 6.196 revisadas + 20.381 pendientes EN. Próximo cursor: ES «Carbonear»; EN «Data rate». Evidencia: `scripts/ingest/wip/apply-batch304.cjs`, `verify-batch304.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 305
- Revisadas 20 fichas por idioma: quince exclusiones ES y once EN; se conservaron cinco ES y nueve EN. Se retiraron voces antiguas, regionales, animales, términos médicos o gramaticales muy especializados, formas no verificadas y una definición circular; se conservaron conceptos generales actuales.
- Runtime sinonimia-v6430: 26.237 ES y 23.801 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.219 revisadas + 25.262 pendientes ES; 6.216 revisadas + 20.361 pendientes EN. Próximo cursor: ES «carcax»; EN «deacon». Evidencia: `scripts/ingest/wip/apply-batch305.cjs`, `verify-batch305.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 306
- Revisadas 20 fichas por idioma: catorce exclusiones ES y cinco EN; se conservaron seis ES y quince EN. Se retiraron formas antiguas, regionales, poco conocidas, zoológicas o muy especializadas; se conservaron términos médicos, mecánicos, religiosos y legales vigentes que pueden necesitar explicación. En inglés se retiraron fichas duplicadas de *deafness* y *death certificate*.
- Runtime sinonimia-v6431: 26.224 ES y 23.798 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.239 revisadas + 25.242 pendientes ES; 6.236 revisadas + 20.341 pendientes EN. Próximo cursor: ES «cardial»; EN «debit». Evidencia: `scripts/ingest/wip/apply-batch306.cjs`, `verify-batch306.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 307
- Revisadas 20 fichas por idioma: diez exclusiones ES y nueve EN; se conservaron diez ES y once EN. Se retiraron variantes raras, acepciones zoológicas, términos técnicos poco conocidos y fichas duplicadas o demasiado básicas; se conservaron términos sanitarios y financieros vigentes que pueden necesitar explicación.
- Runtime sinonimia-v6432: 26.214 ES y 23.789 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.259 revisadas + 25.222 pendientes ES; 6.256 revisadas + 20.321 pendientes EN. Próximo cursor: ES «careo»; EN «decanter». Evidencia: `scripts/ingest/wip/apply-batch307.cjs`, `verify-batch307.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 308
- Revisadas 20 fichas por idioma: diez exclusiones ES y siete EN; se conservaron diez ES y trece EN. Se retiraron voces regionales, acepciones de animales, términos poco frecuentes, duplicados y expresiones no estándar; se mantuvieron voces y conceptos actuales de uso general y financiero.
- Runtime sinonimia-v6433: 26.204 ES y 23.783 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.279 revisadas + 25.202 pendientes ES; 6.276 revisadas + 20.301 pendientes EN. Próximo cursor: ES «cariar»; EN «deck». Evidencia: `scripts/ingest/wip/apply-batch308.cjs`, `verify-batch308.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 309
- Revisadas 20 fichas por idioma: diez exclusiones ES y dos EN; se conservaron diez ES y dieciocho EN. Se retiraron voces poco frecuentes, términos de naturaleza o de uso religioso específico y formas adjetivas menos habituales; se conservaron términos actuales y claros, incluidas las dos formas vigentes *caricaturar* y *caricaturizar*.
- Runtime sinonimia-v6434: 26.195 ES y 23.781 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.299 revisadas + 25.182 pendientes ES; 6.296 revisadas + 20.281 pendientes EN. Próximo cursor: ES «carismático» (sentido religioso); EN «decompose». Evidencia: `scripts/ingest/wip/apply-batch309.cjs`, `verify-batch309.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 310
- Revisadas 20 fichas por idioma: diecisiete exclusiones ES y una EN; se conservaron tres ES y diecinueve EN. Se retiraron voces regionales, históricas o poco frecuentes, conceptos ligados a nombres propios y acepciones animales; se conservaron términos actuales generales y de salud.
- Runtime sinonimia-v6435: 26.178 ES y 23.780 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.319 revisadas + 25.162 pendientes ES; 6.316 revisadas + 20.261 pendientes EN. Próximo cursor: ES «cárnico»; EN «decrepitude». Evidencia: `scripts/ingest/wip/apply-batch310.cjs`, `verify-batch310.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 311
- Revisadas 20 fichas por idioma: dieciséis exclusiones ES y cuatro EN; se conservaron cuatro ES y dieciséis EN. Se retiraron voces regionales, históricas o poco frecuentes, conceptos naturales especializados y una acepción financiera con definición errónea; se mantuvieron expresiones actuales y útiles en salud, música y finanzas.
- Runtime sinonimia-v6436: 26.162 ES y 23.776 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.339 revisadas + 25.142 pendientes ES; 6.336 revisadas + 20.241 pendientes EN. Próximo cursor: ES «carrasca»; EN «deed of sale». Evidencia: `scripts/ingest/wip/apply-batch311.cjs`, `verify-batch311.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 312
- Revisadas 20 fichas por idioma: trece exclusiones ES y cinco EN; se conservaron siete ES y quince EN. Se retiraron voces regionales, poco conocidas o históricas, adverbios independientes, una voz botánica y una acepción zoológica; se mantuvieron expresiones vigentes y acepciones actuales útiles, incluidas las jurídicas.
- Runtime sinonimia-v6437: 26.150 ES y 23.771 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.359 revisadas + 25.122 pendientes ES; 6.356 revisadas + 20.221 pendientes EN. Próximo cursor: ES «Carrilera»; EN «default». Evidencia: `scripts/ingest/wip/apply-batch312.cjs`, `verify-batch312.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.359 revisadas + 25.122 pendientes ES; 6.356 revisadas + 20.221 pendientes EN. Próximo cursor: ES «Carrilera»; EN «default». Evidencia: `scripts/ingest/wip/apply-batch312.cjs`, `verify-batch312.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 313
- Revisadas 20 fichas por idioma: trece exclusiones ES y cuatro EN; se conservaron siete ES y dieciséis EN. Se retiraron voces regionales, poco conocidas o históricas, una forma verbal conjugada, una definición en el idioma equivocado y un duplicado ortográfico regional; se conservaron acepciones actuales y útiles en deporte, empleo, correo, derecho y finanzas.
- Runtime sinonimia-v6438: 26.137 ES y 23.768 EN. Verificación focal correcta: IDs excluidos ausentes, lemas retenidos accesibles por palabra o sinónimo y términos rechazados sin rutas activas.
- Ledger: 6.379 revisadas + 25.102 pendientes ES; 6.376 revisadas + 20.201 pendientes EN. Próximo cursor: ES «Carta rogatoria»; EN «defensive». Evidencia: `scripts/ingest/wip/apply-batch313.cjs`, `verify-batch313.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.379 revisadas + 25.102 pendientes ES; 6.376 revisadas + 20.201 pendientes EN. Próximo cursor: ES «Carta rogatoria»; EN «defensive». Evidencia: `scripts/ingest/wip/apply-batch313.cjs`, `verify-batch313.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 314
- Revisadas 20 fichas por idioma: catorce exclusiones ES y nueve EN; se conservaron seis ES y once EN. Se retiraron voces poco conocidas o especializadas, dos fichas duplicadas, formas transparentes y adverbios; se conservaron acepciones actuales en derecho, finanzas, salud, geografía y descripción de conductas.
- Runtime sinonimia-v6439: 26.124 ES y 23.759 EN. Verificación focal correcta; «definition» se conserva como ruta por una tercera acepción activa pendiente de revisar, mientras se retiran sus fichas básicas duplicadas.
- Ledger: 6.399 revisadas + 25.082 pendientes ES; 6.396 revisadas + 20.181 pendientes EN. Próximo cursor: ES «cartografiar»; EN «definition». Evidencia: `scripts/ingest/wip/apply-batch314.cjs`, `verify-batch314.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.399 revisadas + 25.082 pendientes ES; 6.396 revisadas + 20.181 pendientes EN. Próximo cursor: ES «cartografiar»; EN «definition». Evidencia: `scripts/ingest/wip/apply-batch314.cjs`, `verify-batch314.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 315
- Revisadas 20 fichas ES y 21 EN (se añadió una acepción botánica activa de «defoliation» que aparecía en otra ficha): dieciocho exclusiones ES y diez EN; se conservaron dos ES y once EN. Se retiraron voces regionales, poco conocidas o especializadas, formas básicas o transparentes, animales y plantas, y sentidos duplicados; se mantuvieron términos actuales de cartografía, economía, fotografía y salud.
- Runtime sinonimia-v6440: 26.106 ES y 23.750 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales para las palabras retiradas.
- Ledger: 6.419 revisadas + 25.062 pendientes ES; 6.417 revisadas + 20.160 pendientes EN. Próximo cursor: ES «Cascabeleo»; EN «deforest». Evidencia: `scripts/ingest/wip/apply-batch315.cjs`, `add-batch315-extra-defoliation.cjs`, `verify-batch315.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.419 revisadas + 25.062 pendientes ES; 6.417 revisadas + 20.160 pendientes EN. Próximo cursor: ES «Cascabeleo»; EN «deforest». Evidencia: `scripts/ingest/wip/apply-batch315.cjs`, `add-batch315-extra-defoliation.cjs`, `verify-batch315.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 316
- Revisadas 20 fichas por idioma: quince exclusiones ES y cinco EN; se conservaron cinco ES y quince EN. Se retiraron voces raras, regionales o de animales, formas derivadas poco útiles y sentidos morales peyorativos; se conservaron términos actuales de geografía, herramientas, seguridad, medicina y acciones cotidianas.
- Runtime sinonimia-v6443: 26.092 ES y 23.745 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales para las palabras retiradas.
- Ledger: 6.439 revisadas + 25.042 pendientes ES; 6.437 revisadas + 20.140 pendientes EN. Próximo cursor: ES «Casco integral»; EN «degrade». Evidencia: `scripts/ingest/wip/apply-batch316.cjs`, `verify-batch316.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.439 revisadas + 25.042 pendientes ES; 6.437 revisadas + 20.140 pendientes EN. Próximo cursor: ES «Casco integral»; EN «degrade». Evidencia: `scripts/ingest/wip/apply-batch316.cjs`, `verify-batch316.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 317
- Revisadas 20 fichas por idioma: trece exclusiones ES y cinco EN; se conservaron siete ES y quince EN. Se retiraron voces regionales, poco conocidas o especializadas, una acepción animal, términos religiosos raros y usos derivados poco útiles; se mantuvieron palabras actuales de salud, seguridad, economía, actividades cotidianas y situaciones sociales.
- Runtime sinonimia-v6443: 26.080 ES y 23.740 EN. Verificación focal correcta. La acepción teológica de «deify» se retiró; el sentido figurado vigente permanece accesible y se revisa en el siguiente lote.
- Ledger: 6.459 revisadas + 25.022 pendientes ES; 6.457 revisadas + 20.120 pendientes EN. Próximo cursor: ES «Castañetear»; EN «Deify». Evidencia: `scripts/ingest/wip/apply-batch317.cjs`, `verify-batch317.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.459 revisadas + 25.022 pendientes ES; 6.457 revisadas + 20.120 pendientes EN. Próximo cursor: ES «Castañetear»; EN «Deify». Evidencia: `scripts/ingest/wip/apply-batch317.cjs`, `verify-batch317.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 318
- Revisadas 21 fichas ES (se añadió una acepción activa complementaria de «castorina») y 20 EN: diecisiete exclusiones ES y siete EN; se conservaron cuatro ES y trece EN. Se retiraron voces regionales, plantas y animales, sentidos históricos o poco frecuentes, una definición errónea y sentidos religiosos especializados; se conservaron términos actuales y útiles en seguridad, salud, empleo y situaciones cotidianas.
- Runtime sinonimia-v6443: 26.064 ES y 23.733 EN. Verificación focal correcta, incluidas las dos acepciones de «deify»: retirada la voz teológica poco frecuente y conservado el sentido figurado de admirar intensamente.
- Ledger: 6.480 revisadas + 25.001 pendientes ES; 6.477 revisadas + 20.100 pendientes EN. Próximo cursor: ES «Castra»; EN «deleterious». Evidencia: `scripts/ingest/wip/apply-batch318.cjs`, `add-batch318-extra-castorina.cjs`, `verify-batch318.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.480 revisadas + 25.001 pendientes ES; 6.477 revisadas + 20.100 pendientes EN. Próximo cursor: ES «Castra»; EN «deleterious». Evidencia: `scripts/ingest/wip/apply-batch318.cjs`, `add-batch318-extra-castorina.cjs`, `verify-batch318.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 319
- Revisadas 20 fichas por idioma: catorce exclusiones ES y cuatro EN; se conservaron seis ES y dieciséis EN. Se retiraron voces regionales, históricas, animales o de apicultura, términos poco frecuentes, una definición errónea y sentidos científicos especializados; se conservaron términos actuales de uso cotidiano, jurídico y financiero.
- Runtime sinonimia-v6444: 26.052 ES y 23.729 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales para las palabras retiradas.
- Ledger: 6.500 revisadas + 24.981 pendientes ES; 6.497 revisadas + 20.080 pendientes EN. Próximo cursor: ES «cataclismo»; EN «delicious». Evidencia: `scripts/ingest/wip/apply-batch319.cjs`, `verify-batch319.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.500 revisadas + 24.981 pendientes ES; 6.497 revisadas + 20.080 pendientes EN. Próximo cursor: ES «cataclismo»; EN «delicious». Evidencia: `scripts/ingest/wip/apply-batch319.cjs`, `verify-batch319.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 320
- Revisadas 20 fichas por idioma: doce exclusiones ES y cinco EN; se conservaron ocho ES y quince EN. Se retiraron voces históricas, religiosas, regionales o poco frecuentes, palabras demasiado básicas y sentidos figurados poco usados; se conservaron términos actuales de salud, política, procesos, derecho, deuda y discurso público.
- Runtime sinonimia-v6445: 26.039 ES y 23.724 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales para las palabras retiradas.
- Ledger: 6.520 revisadas + 24.961 pendientes ES; 6.517 revisadas + 20.060 pendientes EN. Próximo cursor: ES «Catarrino»; EN «deliver». Evidencia: `scripts/ingest/wip/apply-batch320.cjs`, `verify-batch320.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
- Ledger: 6.520 revisadas + 24.961 pendientes ES; 6.517 revisadas + 20.060 pendientes EN. Próximo cursor: ES «Catarrino»; EN «deliver». Evidencia: `scripts/ingest/wip/apply-batch320.cjs`, `verify-batch320.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 321
- Revisadas 20 fichas por idioma: once exclusiones ES y seis EN; se conservaron nueve ES y catorce EN. Se retiraron voces zoológicas, históricas, religiosas o regionales y algunas formas de uso muy limitado; se conservaron vocabulario médico, legal, administrativo y de uso diario.
- Índice generado: 25.977 entradas ES y 23.682 EN. Verificación específica del lote correcta, sin fichas excluidas activas ni rutas residuales.
- Ledger: 6.540 revisadas + 24.941 pendientes ES; 6.537 revisadas + 20.040 pendientes EN. Próximo cursor: ES «Categorizar»; EN «demanding».
### 2026-12-03 — auditoría editorial integral, lote 322
- Revisadas 20 fichas por idioma: quince exclusiones ES y diez EN; se conservaron cinco ES y diez EN. Se retiraron voces religiosas poco conocidas, usos despectivos, regionalismos, términos de fauna y botánica y varios conceptos técnicos; se conservaron palabras útiles en geometría, medicina, demografía y economía.
- Índice generado: 25.977 entradas ES y 23.682 EN. Verificación específica del lote correcta, sin fichas excluidas activas ni rutas residuales.
- Ledger: 6.560 revisadas + 24.921 pendientes ES; 6.557 revisadas + 20.020 pendientes EN. Próximo cursor: ES «Catolicidad»; EN «Demiurgic».
### 2026-12-03 — auditoría editorial integral, lote 323
- Revisadas 20 fichas por idioma: quince exclusiones ES y seis EN; se conservaron cinco ES y catorce EN. Se retiraron gentilicios, derivados de nombres propios, regionalismos, voces poco frecuentes y términos teológicos o botánicos; se conservaron conceptos vigentes de religión, política y población.
- Índice generado: 25.977 entradas ES y 23.682 EN. Verificación específica del lote correcta, sin fichas excluidas activas ni rutas residuales.
- Ledger: 6.580 revisadas + 24.901 pendientes ES; 6.577 revisadas + 20.000 pendientes EN. Próximo cursor: ES «Causador»; EN «Demonstrable».
### 2026-12-03 — auditoría editorial integral, lote 324
- Revisadas 20 fichas ES y 21 EN (se añadió una segunda ficha activa de «demurrage»): diez exclusiones ES y nueve EN; se conservaron diez ES y doce EN. Se retiraron regionalismos, términos técnicos poco conocidos y duplicados; se conservaron términos actuales de salud, trabajo, derecho, opinión pública y comunicación.
- Índice generado: 25.977 entradas ES y 23.682 EN. Verificación específica del lote correcta, sin fichas excluidas activas ni rutas residuales.
- Ledger: 6.600 revisadas + 24.881 pendientes ES; 6.598 revisadas + 19.979 pendientes EN. Próximo cursor: ES «Cayá»; EN «Demystifier».
### 2026-12-03 — auditoría editorial integral, lote 325
- Revisadas 20 fichas ES y 21 EN (se añadió un tercer sentido matemático de «denominate»): diecinueve exclusiones ES y once EN; se conservó una ES y diez EN. Se retiraron voces regionales, animales y plantas, expresiones poco frecuentes, una variante ortográfica, términos demasiado especializados y sentidos legales dependientes de cada país.
- Índice generado: 25.977 entradas ES y 23.682 EN. Verificación específica del lote correcta, sin fichas excluidas activas ni rutas residuales.
- Ledger: 6.620 revisadas + 24.861 pendientes ES; 6.619 revisadas + 19.958 pendientes EN. Próximo cursor: ES «Cebar»; EN «denote». Evidencia: `scripts/ingest/wip/apply-batch321.cjs` a `apply-batch325.cjs`, `add-batch324-extra-demurrage.cjs`, `add-batch325-extra-denominate.cjs` y verificadores por lote. Fuentes: DLE y Collins.
- Ledger: 6.620 revisadas + 24.861 pendientes ES; 6.619 revisadas + 19.958 pendientes EN. Próximo cursor: ES «Cebar»; EN «denote». Evidencia: `scripts/ingest/wip/apply-batch321.cjs` a `apply-batch325.cjs`, `add-batch324-extra-demurrage.cjs`, `add-batch325-extra-denominate.cjs` y verificadores por lote. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lote 326
- Revisadas 20 fichas por idioma: catorce exclusiones ES y seis EN; se conservaron seis ES y catorce EN. Se retiraron voces animales o vegetales, regionalismos, términos médicos o químicos poco conocidos y sentidos despectivos; se conservaron palabras vigentes de uso diario, médico y físico.
- Índice generado: 25.928 entradas ES y 23.662 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales.
- Ledger: 6.640 revisadas + 24.841 pendientes ES; 6.639 revisadas + 19.938 pendientes EN. Próximo cursor: ES «Cedro»; EN «dent».
### 2026-12-03 — auditoría editorial integral, lote 327
- Revisadas 20 fichas por idioma: diecisiete exclusiones ES y siete EN; se conservaron tres ES y trece EN. Se retiraron usos desusados, regionales, botánicos, zoológicos o muy especializados, así como una definición médica imprecisa; se conservaron términos vigentes de trámites, salud, cuidado personal y acciones comunes.
- Índice generado: 25.928 entradas ES y 23.662 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales.
- Ledger: 6.660 revisadas + 24.821 pendientes ES; 6.659 revisadas + 19.918 pendientes EN. Próximo cursor: ES «Ceiba»; EN «deoxidizer».
### 2026-12-03 — auditoría editorial integral, lote 328
- Revisadas 20 fichas por idioma: dieciocho exclusiones ES y siete EN; se conservaron dos ES y trece EN. Se retiraron términos vegetales, raros, desusados o demasiado técnicos y sentidos regionales; se conservaron palabras actuales en transporte, empleo, tiendas, higiene, botánica aplicada y responsabilidad.
- Índice generado: 25.928 entradas ES y 23.662 EN. Verificación focal correcta: fichas excluidas ausentes, retenidas accesibles y sin rutas residuales.
- Ledger: 6.680 revisadas + 24.801 pendientes ES; 6.679 revisadas + 19.898 pendientes EN. Próximo cursor: ES «Celestinear»; EN «deplore». Evidencia: `scripts/ingest/wip/apply-batch326.cjs` a `apply-batch328.cjs`, `verify-batches326-328.cjs`, exclusiones por ID y listas de rechazo. Fuentes: DLE y Collins.
### 2026-12-03 — auditoría editorial integral, lotes 329–333
- Revisadas 100 fichas por idioma: 71 exclusiones ES y 46 EN; se conservaron 29 ES y 54 EN. Se retiraron voces regionales, desusadas, poco conocidas, zoológicas, botánicas y especializadas, junto con definiciones erróneas y duplicados. Se conservaron entradas actuales y útiles en salud, mediciones, trámites y vida diaria.
- Índice generado: 25.860 entradas ES y 23.616 EN. Verificación focal correcta en los cinco lotes: exclusiones ausentes, lemas conservados localizables y sin rutas residuales.
- Evidencia: `scripts/ingest/wip/apply-batch329.cjs` a `apply-batch333.cjs`, `verify-batches329-333.cjs`, exclusiones por ID y listas de rechazo.
### 2026-12-03 — auditoría editorial integral, lotes 334–338
- Revisadas 100 fichas por idioma: 72 exclusiones ES y 53 EN; se conservaron 28 ES y 47 EN. Se retiraron voces animales, botánicas, regionales, antiguas y poco frecuentes, además de usos jurídicos o técnicos, duplicados y definiciones incorrectas. Se conservaron entradas útiles de salud, trámites, tecnología y vida diaria.
- Índice generado: 25.796 entradas ES y 23.563 EN. Verificación focal correcta en los lotes 329–338: exclusiones ausentes, lemas conservados localizables y sin rutas residuales.
- Ledger: 6.880 revisadas + 24.601 pendientes ES; 6.879 revisadas + 19.698 pendientes EN. Próximo cursor: ES «Chabacanería»; EN «detox». Evidencia: `scripts/ingest/wip/apply-batch334.cjs` a `apply-batch338.cjs` y `verify-batches329-338.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 339–345
- Revisadas 140 fichas por idioma: 106 exclusiones ES y 64 EN; se conservaron 34 ES y 76 EN. Se retiraron voces regionales, poco conocidas, desusadas, zoológicas, botánicas y especializadas, además de entradas duplicadas o con definiciones erróneas. Se conservaron palabras de uso actual sobre salud, trámites, tecnología, comunicación y vida diaria.
- Índice generado: 25.697 entradas ES y 23.499 EN. Verificación focal correcta en los lotes 329–345: exclusiones ausentes, lemas conservados localizables y sin rutas residuales.
- Ledger: 7.020 revisadas + 24.461 pendientes ES; 7.019 revisadas + 19.558 pendientes EN. Próximo cursor: ES «Chatear»; EN «dictate». Evidencia: `scripts/ingest/wip/apply-batch339.cjs` a `apply-batch345.cjs` y `verify-batches329-345.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 346–350
- Revisadas 100 fichas por idioma: 73 exclusiones ES y 44 EN; se conservaron 27 ES y 56 EN. Se retiraron voces regionales, poco conocidas, desusadas, zoológicas, botánicas y especializadas, además de entradas duplicadas o con definiciones erróneas.
- Índice generado: 25.626 entradas ES y 23.455 EN. Verificación focal correcta, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.120 revisadas + 24.361 pendientes ES; 7.119 revisadas + 19.458 pendientes EN. Evidencia: `scripts/ingest/wip/apply-batch346.cjs` a `apply-batch350.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 351–355
- Revisadas 100 fichas por idioma: 72 exclusiones ES y 31 EN; se conservaron 28 ES y 69 EN. Se retiraron entradas regionales, poco conocidas, antiguas, animales o vegetales, y sentidos duplicados o incorrectos.
- Índice generado: 25.557 entradas ES y 23.424 EN. Verificación focal correcta en los lotes 329–355, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.220 revisadas + 24.261 pendientes ES; 7.219 revisadas + 19.358 pendientes EN. Próximo cursor: ES «Churrasco»; EN «discomfort». Evidencia: `scripts/ingest/wip/apply-batch351.cjs` a `apply-batch355.cjs` y `verify-batches329-355.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 356–360
- Revisadas 100 fichas por idioma: 74 exclusiones ES y 35 EN; se conservaron 26 ES y 65 EN. Se retiraron términos regionales, poco conocidos, históricos o especializados, animales, definiciones incorrectas y acepciones redundantes.
- Índice generado: 25.486 entradas ES y 23.389 EN. Verificación focal correcta, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.320 revisadas + 24.161 pendientes ES; 7.319 revisadas + 19.258 pendientes EN. Próximo cursor: ES «Cinchar»; EN «Disinfectant». Evidencia: `scripts/ingest/wip/apply-batch356.cjs` a `apply-batch360.cjs` y `verify-batches356-360.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 361–365
- Revisadas 100 fichas por idioma: 75 exclusiones ES y 17 EN; se conservaron 25 ES y 83 EN. Se retiraron términos numéricos, regionales, animales o vegetales, técnicos y poco conocidos, así como definiciones erróneas y sentidos jurídicos dependientes de cada país.
- Índice generado: 25.412 entradas ES y 23.372 EN. Verificación focal correcta, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.420 revisadas + 24.061 pendientes ES; 7.419 revisadas + 19.158 pendientes EN. Próximo cursor: ES «Civilidad»; EN «Dissonant». Evidencia: `scripts/ingest/wip/apply-batch361.cjs` a `apply-batch365.cjs` y `verify-batches361-365.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 366–370
- Revisadas 100 fichas por idioma: 62 exclusiones ES y 32 EN; se conservaron 38 ES y 68 EN. Se retiraron voces raras, antiguas, animales, términos jurídicos dependientes del país, entradas de marcas o servicios específicos, y sentidos duplicados o incorrectos.
- Índice generado: 25.354 entradas ES y 23.340 EN. Verificación focal correcta, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.520 revisadas + 23.961 pendientes ES; 7.519 revisadas + 19.058 pendientes EN. Próximo cursor: ES «Clínker»; EN «divinity». Evidencia: `scripts/ingest/wip/apply-batch366.cjs` a `apply-batch370.cjs` y `verify-batches366-370.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 371–375
- Revisadas 100 fichas por idioma: 64 exclusiones ES y 52 EN; se conservaron 36 ES y 48 EN. Se retiraron voces antiguas o regionales, animales y plantas, sentidos jurídicos locales, términos técnicos y entradas duplicadas o poco conocidas.
- Ledger: 7.620 revisadas + 23.861 pendientes ES; 7.619 revisadas + 18.958 pendientes EN. Próximo cursor: ES «Codificar»; EN «doorcase». Evidencia: `scripts/ingest/wip/apply-batch371.cjs` a `apply-batch375.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 376–380
- Revisadas 100 fichas por idioma: 54 exclusiones ES y 39 EN; se conservaron 46 ES y 61 EN. Se retiraron términos legales dependientes del país, voces técnicas o antiguas, regionalismos, sentidos animales o vegetales y definiciones incorrectas.
- Índice actualizado tras los lotes 371–380: 25.239 entradas ES y 23.249 EN. Verificación focal correcta en los lotes 376–380, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.720 revisadas + 23.761 pendientes ES; 7.719 revisadas + 18.858 pendientes EN. Próximo cursor: ES «Colateral»; EN «dream catcher». Evidencia: `scripts/ingest/wip/apply-batch376.cjs` a `apply-batch380.cjs` y `verify-batches376-380.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 381–385
- Revisadas 100 fichas por idioma: 67 exclusiones ES y 19 EN; se conservaron 33 ES y 81 EN. Se retiraron vocabulario de animales y plantas, términos jurídicos o institucionales locales, voces antiguas o regionales, sentidos técnicos y definiciones incorrectas.
- Índice generado: 25.174 entradas ES y 23.230 EN. Verificación focal correcta, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.820 revisadas + 23.661 pendientes ES; 7.819 revisadas + 18.758 pendientes EN. Próximo cursor: ES «Colpe»; EN «duct». Evidencia: `scripts/ingest/wip/apply-batch381.cjs` a `apply-batch385.cjs` y `verify-batches381-385.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 386–390
- Revisadas 100 fichas por idioma: 64 exclusiones ES y 39 EN; se conservaron 36 ES y 61 EN. Se retiraron voces regionales, raras, antiguas y especializadas, figuras legales dependientes de cada país, definiciones erróneas y vocabulario zoológico.
- Índice generado: 25.113 entradas ES y 23.191 EN. Verificación focal correcta en los lotes 386–390, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 7.920 revisadas + 23.561 pendientes ES; 7.919 revisadas + 18.658 pendientes EN. Próximo cursor: ES «Compactar»; EN «dysentery». Evidencia: `scripts/ingest/wip/apply-batch386.cjs` a `apply-batch390.cjs` y `verify-batches386-390.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 391–395
- Revisadas 100 fichas por idioma: 56 exclusiones ES y 72 EN; se conservaron 44 ES y 28 EN. Se retiraron formas antiguas o poco usadas, términos técnicos o religiosos muy especializados, gentilicios y definiciones erróneas o duplicadas.
- Índice generado: 25.062 entradas ES y 23.119 EN. Verificación focal correcta en los lotes 391–395, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 8.020 revisadas + 23.461 pendientes ES; 8.019 revisadas + 18.458 pendientes EN. Próximo cursor: ES «Concavidad»; EN «ecumenical». Evidencia: `scripts/ingest/wip/apply-batch391.cjs` a `apply-batch395.cjs` y `verify-batches391-395.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 396–400
- Revisadas 100 fichas por idioma: 65 exclusiones ES y 74 EN; se conservaron 35 ES y 26 EN. Se retiraron términos locales, formas raras o antiguas, tecnicismos poco conocidos, entradas redundantes y acepciones comunes que no necesitan explicación.
- Índice actualizado tras los lotes 396–405: 24.944 entradas ES y 22.975 EN. Verificación focal correcta en los lotes 396–400, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 8.120 revisadas + 23.361 pendientes ES; 8.119 revisadas + 18.558 pendientes EN. Próximo cursor: ES «Conectar»; EN «electrical panel». Evidencia: `scripts/ingest/wip/apply-batch396.cjs` a `apply-batch400.cjs` y `verify-batches396-400.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 401–405
- Revisadas 100 fichas por idioma: 65 exclusiones ES y 70 EN; se conservaron 35 ES y 30 EN. Se retiraron términos zoológicos y botánicos, regionalismos, formas antiguas, tecnicismos raros y duplicados, conservando vocabulario actual de vivienda, salud, tecnología y trámites.
- Verificación focal correcta en los lotes 401–405, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 8.220 revisadas + 23.261 pendientes ES; 8.219 revisadas + 18.458 pendientes EN. Próximo cursor: ES «Conjeturador»; EN «elucidate». Evidencia: `scripts/ingest/wip/apply-batch401.cjs` a `apply-batch405.cjs` y `verify-batches401-405.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 406–410
- Revisadas 100 fichas por idioma: 61 exclusiones ES y 52 EN; se conservaron 39 ES y 48 EN. Se retiraron formas antiguas, tecnicismos poco conocidos, gentilicios y vocabulario animal o vegetal, manteniendo términos actuales de salud, vida diaria y servicios.
- Índice actualizado tras los lotes 406–415: 24.838 entradas ES y 22.881 EN. Verificación focal correcta en los lotes 406–410, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 8.320 revisadas + 23.161 pendientes ES; 8.319 revisadas + 18.258 pendientes EN. Próximo cursor: ES «Consustanciarse»; EN «emetine». Evidencia: `scripts/ingest/wip/apply-batch406.cjs` a `apply-batch410.cjs` y `verify-batches406-415.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 411–415
- Revisadas 100 fichas por idioma: 48 exclusiones ES y 42 EN; se conservaron 52 ES y 58 EN. Se retiraron acepciones desusadas, localismos, gentilicios, tecnicismos poco conocidos, términos zoológicos y definiciones duplicadas o erróneas.
- Verificación focal correcta en los lotes 411–415, sin exclusiones activas, fichas conservadas inaccesibles ni rutas residuales.
- Ledger: 8.420 revisadas + 23.061 pendientes ES; 8.419 revisadas + 18.158 pendientes EN. Próximo cursor: ES «Contraluz»; EN «encounter». Evidencia: `scripts/ingest/wip/apply-batch411.cjs` a `apply-batch415.cjs` y `verify-batches406-415.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 416–420
- Revisadas 100 fichas por idioma: 54 exclusiones ES y 41 EN; se conservaron 46 ES y 59 EN. Se retiraron términos raros, desusados, jurídicos o administrativos dependientes de cada país, sentidos técnicos poco conocidos y definiciones duplicadas o inválidas.
- Índice reconstruido: 24.789 entradas ES y 22.840 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas. Se corrigió la exclusión accidental de «enemy», que es una palabra común.
- Ledger: 8.520 revisadas + 22.961 pendientes ES; 8.519 revisadas + 18.058 pendientes EN. Próximo cursor: ES «Conventual»; EN «enjoy». Evidencia: `scripts/ingest/wip/apply-batch416.cjs` a `apply-batch420.cjs` y `verify-batches416-420.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 421–425
- Revisadas 100 fichas por idioma: 73 exclusiones ES y 45 EN; se conservaron 27 ES y 55 EN. Se retiraron regionalismos, términos raros o desusados, voces técnicas o administrativas poco conocidas, palabras relacionadas con animales y sentidos repetidos.
- Índice reconstruido: 24.718 entradas ES y 22.795 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 8.620 revisadas + 22.861 pendientes ES; 8.619 revisadas + 17.958 pendientes EN. Próximo cursor: ES «Copular»; EN «epigenetic». Evidencia: `scripts/ingest/wip/apply-batch421.cjs` a `apply-batch425.cjs` y `verify-batches421-425.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 426–435
- Revisadas 200 fichas por idioma: 141 exclusiones ES y 100 EN; se conservaron 59 ES y 100 EN. Se retiraron voces animales, regionalismos, términos históricos y técnicos poco conocidos, formas desusadas, acepciones duplicadas y entradas con definiciones inválidas.
- Índice reconstruido: 24.586 entradas ES y 22.695 EN. Verificación focal correcta en los diez lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 8.820 revisadas + 22.661 pendientes ES; 8.819 revisadas + 17.758 pendientes EN. Próximo cursor: ES «Corvadura»; EN «Evaporator». Evidencia: `scripts/ingest/wip/apply-batch426.cjs` a `apply-batch435.cjs` y `verify-batches426-435.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 436–440
- Revisadas 100 fichas por idioma: 66 exclusiones ES y 34 EN; se conservaron 34 ES y 66 EN. Se retiraron regionalismos, sentidos zoológicos, tecnicismos poco conocidos, usos antiguos y definiciones locales o duplicadas.
- Índice reconstruido: 24.524 entradas ES y 22.661 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas. Se separó «cosquillear» del sinónimo excluido «cosquillar» para conservar su acceso.
- Ledger: 8.920 revisadas + 22.561 pendientes ES; 8.919 revisadas + 17.658 pendientes EN. Próximo cursor: ES «Creacionismo»; EN «Execute». Evidencia: `scripts/ingest/wip/apply-batch436.cjs` a `apply-batch440.cjs` y `verify-batches436-440.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 441–445
- Revisadas 100 fichas por idioma: 66 exclusiones ES y 41 EN; se conservaron 34 ES y 59 EN. Se retiraron términos regionales, técnicos, históricos, médicos o jurídicos poco conocidos, así como definiciones erróneas o duplicadas.
- Índice reconstruido: 24.461 entradas ES y 22.620 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.020 revisadas + 22.461 pendientes ES; 9.019 revisadas + 17.558 pendientes EN. Próximo cursor: ES «Cristalizable»; EN «experiment». Evidencia: `scripts/ingest/wip/apply-batch441.cjs` a `apply-batch445.cjs` y `verify-batches441-445.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 446–450
- Revisadas 100 fichas por idioma: 65 exclusiones ES y 41 EN; se conservaron 35 ES y 59 EN. Se retiraron términos científicos, jurídicos y médicos especializados, regionalismos, arcaísmos, errores ortográficos y definiciones inválidas o duplicadas.
- Índice reconstruido: 24.401 entradas ES y 22.580 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.120 revisadas + 22.361 pendientes ES; 9.119 revisadas + 17.458 pendientes EN. Próximo cursor: ES «Cuajarón»; EN «exudative». Evidencia: `scripts/ingest/wip/apply-batch446.cjs` a `apply-batch450.cjs` y `verify-batches446-450.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 451–455
- Revisadas 100 fichas por idioma: 54 exclusiones ES y 36 EN; se conservaron 46 ES y 64 EN. Se retiraron regionalismos, ordinales, tecnicismos médicos, jurídicos y científicos poco conocidos, acepciones duplicadas y definiciones incorrectas.
- Índice reconstruido: 24.351 entradas ES y 22.544 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.220 revisadas + 22.261 pendientes ES; 9.219 revisadas + 17.358 pendientes EN. Próximo cursor: ES «Cuentagotas»; EN «falsity». Evidencia: `scripts/ingest/wip/apply-batch451.cjs` a `apply-batch455.cjs` y `verify-batches451-455.cjs`.
### 2026-12-03 — auditoría editorial integral, lote 456
- Revisadas 20 fichas por idioma: 14 exclusiones ES y 8 EN; se conservaron 6 ES y 12 EN. Se retiraron voces regionales, literarias, históricas, jurídicas y técnicas poco conocidas, y sentidos abstractos o redundantes.
- Índice reconstruido: 24.337 entradas ES y 22.536 EN. Verificación focal correcta: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.240 revisadas + 22.241 pendientes ES; 9.239 revisadas + 17.338 pendientes EN. Próximo cursor: ES «Cuilio»; EN «fanatic». Evidencia: `scripts/ingest/wip/apply-batch456.cjs` y `verify-batch456.cjs`.
### 2026-12-03 — auditoría editorial integral, lote 457
- Revisadas 20 fichas por idioma: 16 exclusiones ES y 4 EN; se conservaron 4 ES y 16 EN. Se retiraron voces regionales, zoológicas, históricas y legales, además de tecnicismos poco conocidos.
- Índice reconstruido: 24.322 entradas ES y 22.532 EN. Verificación focal correcta: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.260 revisadas + 22.221 pendientes ES; 9.259 revisadas + 17.318 pendientes EN. Próximo cursor: ES «Cultedad»; EN «fantastic». Evidencia: `scripts/ingest/wip/apply-batch457.cjs` y `verify-batch457.cjs`.
### 2026-12-03 — auditoría editorial integral, lote 458
- Revisadas 20 fichas por idioma: 13 exclusiones ES y 6 EN; se conservaron 7 ES y 14 EN. Se retiraron voces literarias poco conocidas, expresiones locales, tecnicismos eléctricos y el formato regional de fantasía deportiva.
- Índice reconstruido: 24.311 entradas ES y 22.526 EN. Verificación focal correcta: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.280 revisadas + 22.201 pendientes ES; 9.279 revisadas + 17.298 pendientes EN. Próximo cursor: ES «Cumbral»; EN «farinaceous». Evidencia: `scripts/ingest/wip/apply-batch458.cjs` y `verify-batch458.cjs`.
### 2026-12-03 — auditoría editorial integral, lote 459
- Revisadas 20 fichas por idioma: 16 exclusiones ES y 10 EN; se conservaron 4 ES y 10 EN. Se retiraron voces poco frecuentes, trámites propios de España, definiciones inválidas, expresiones históricas y sentidos redundantes.
- Índice reconstruido: 24.296 entradas ES y 22.516 EN. Verificación focal correcta: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.300 revisadas + 22.181 pendientes ES; 9.299 revisadas + 17.278 pendientes EN. Próximo cursor: ES «Cuota derrama»; EN «Fatigue». Evidencia: `scripts/ingest/wip/apply-batch459.cjs` y `verify-batch459.cjs`.
### 2026-12-03 — auditoría editorial integral, lote 460
- Revisadas 20 fichas por idioma: 14 exclusiones ES y 10 EN; se conservaron 6 ES y 10 EN. Se retiraron regionalismos, siglas y trámites locales, voces mitológicas o animales, tecnicismos y una definición defectuosa.
- Índice reconstruido: 24.282 entradas ES y 22.506 EN. Verificación focal correcta: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.320 revisadas + 22.161 pendientes ES; 9.319 revisadas + 17.258 pendientes EN. Próximo cursor: ES «Curanderismo»; EN «feasibility». Evidencia: `scripts/ingest/wip/apply-batch460.cjs` y `verify-batch460.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 461–465
- Revisadas 100 fichas por idioma: 72 exclusiones ES y 43 EN; se conservaron 28 ES y 57 EN. Se retiraron voces regionales, históricas, animales, forestales, jurídicas y técnicas, junto con entradas duplicadas o definiciones incorrectas.
- Índice reconstruido: 24.216 entradas ES y 22.463 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.420 revisadas + 22.061 pendientes ES; 9.419 revisadas + 17.158 pendientes EN. Próximo cursor: ES «Datos móviles»; EN «fencing». Evidencia: `scripts/ingest/wip/apply-batch461.cjs` a `apply-batch465.cjs` y `verify-batches461-465.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 466–470
- Revisadas 100 fichas por idioma: 59 exclusiones ES y 59 EN; se conservaron 41 ES y 41 EN. Se retiraron regionalismos, términos legales o científicos especializados, entradas históricas, definiciones repetidas y voces poco conocidas.
- Índice reconstruido: 24.157 entradas ES y 22.404 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.520 revisadas + 21.961 pendientes ES; 9.519 revisadas + 17.058 pendientes EN. Próximo cursor: ES «Decuplicar»; EN «filature». Evidencia: `scripts/ingest/wip/apply-batch466.cjs` a `apply-batch470.cjs` y `verify-batches466-470.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 471–475
- Revisadas 100 fichas por idioma: 58 exclusiones ES y 51 EN; se conservaron 42 ES y 49 EN. Se retiraron arcaísmos, regionalismos, tecnicismos, vocabulario de animales y plantas, variantes redundantes y definiciones erróneas.
- Índice reconstruido: 24.100 entradas ES y 22.353 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.620 revisadas + 21.861 pendientes ES; 9.619 revisadas + 16.958 pendientes EN. Próximo cursor: ES «Delirio»; EN «fissure». Evidencia: `scripts/ingest/wip/apply-batch471.cjs` a `apply-batch475.cjs` y `verify-batches471-475.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 476–480
- Revisadas 100 fichas por idioma: 57 exclusiones ES y 40 EN; se conservaron 43 ES y 60 EN. Se retiraron regionalismos, sentidos jurídicos locales, arcaísmos, tecnicismos científicos y entradas duplicadas o imprecisas.
- Índice reconstruido: 24.045 entradas ES y 22.314 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.720 revisadas + 21.761 pendientes ES; 9.719 revisadas + 16.858 pendientes EN. Próximo cursor: ES «Deprimir»; EN «Flawlessness». Evidencia: `scripts/ingest/wip/apply-batch476.cjs` a `apply-batch480.cjs` y `verify-batches476-480.cjs`.
### 2026-12-03 — auditoría editorial integral, lotes 481–485
- Revisadas 100 fichas por idioma: 47 exclusiones ES y 46 EN; se conservaron 53 ES y 54 EN. Se retiraron voces regionales, históricas, animales o vegetales, términos técnicos y legales locales, y definiciones duplicadas o poco claras.
- Índice reconstruido: 24.000 entradas ES y 22.268 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 9.820 revisadas + 21.661 pendientes ES; 9.819 revisadas + 16.758 pendientes EN. Próximo cursor: ES «Desajustar»; EN «flounder». Evidencia: `scripts/ingest/wip/apply-batch481.cjs` a `apply-batch485.cjs` y `verify-batches481-485.cjs`.

### 2026-12-03 — auditoría editorial integral, lotes 486–490
- Revisadas 100 fichas por idioma: 50 exclusiones ES y 22 EN; se conservaron 50 ES y 78 EN. Se excluyeron acepciones poco conocidas, desusadas, regionales, técnicas o históricas; sentidos específicos de animales e insectos; y derivados poco prácticos. Se conservaron las acepciones comunes cuando una misma palabra tenía también un uso excluido.
- Índice reconstruido: 23.953 entradas ES y 22.246 EN. Verificación focal: 50 exclusiones ES y 22 EN ausentes, 50 fichas ES y 78 EN conservadas con ruta, sin rutas residuales para formas rechazadas sin acepción retenida.
- Ledger: 9.920 revisadas + 21.561 pendientes ES; 9.919 revisadas + 16.658 pendientes EN. Próximo cursor: ES «Desatinar»; EN «focus». Evidencia: `scripts/ingest/wip/apply-batch486.cjs` a `apply-batch490.cjs`; caché `sinonimia-v26`.

### 2026-12-03 — auditoría editorial integral, lotes 491–495
- Revisadas 100 fichas por idioma: 58 exclusiones ES y 34 EN; se conservaron 42 ES y 66 EN. Se retiraron voces regionales, poco frecuentes, desusadas o técnicas, sentidos históricos, animales o plantas, y fichas redundantes o imprecisas.
- Índice reconstruido: 23.895 entradas ES y 22.212 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas.
- Ledger: 10.020 revisadas + 21.461 pendientes ES; 10.019 revisadas + 16.558 pendientes EN. Próximo cursor: ES «Descerar»; EN «foot». Evidencia: `scripts/ingest/wip/apply-batch491.cjs` a `apply-batch495.cjs`; caché `sinonimia-v27`.

### 2026-12-03 — auditoría editorial integral, lotes 496–500
- Revisadas 100 fichas por idioma: 49 exclusiones ES y 39 EN; se conservaron 51 ES y 61 EN. Se retiraron formas desusadas, regionales, técnicas o redundantes, voces ligadas a animales o plantas y algunas fichas con definiciones imprecisas.
- Índice reconstruido: 23.850 entradas ES y 22.173 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas. Build: 260 archivos, 85 reescritos, 1.393,6 s.
- Ledger: 10.120 revisadas + 21.361 pendientes ES; 10.119 revisadas + 16.458 pendientes EN. Próximo cursor: ES «Descriptivo»; EN «Formate». Caché `sinonimia-v28`. Evidencia: `scripts/ingest/wip/apply-batch496.cjs` a `apply-batch500.cjs` y verificación focal de índices.

### 2026-12-03 — auditoría editorial integral, lotes 501–505
- Revisadas 100 fichas por idioma: 53 exclusiones ES y 43 EN; se conservaron 47 ES y 57 EN. Se retiraron voces técnicas, regionales, históricas o poco frecuentes, sentidos ligados a animales y plantas, duplicados y definiciones imprecisas.
- Índice reconstruido: 23.798 entradas ES y 22.130 EN. Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas. Build: 260 archivos, 90 reescritos, 268,0 s.
- Ledger: 10.220 revisadas + 21.261 pendientes ES; 10.219 revisadas + 16.358 pendientes EN. Próximo cursor: ES «Desencharcar»; EN «Freedom of information request». Caché `sinonimia-v29`. Evidencia: `scripts/ingest/wip/apply-batch501.cjs` a `apply-batch505.cjs` y verificación focal de índices.

### 2026-12-03 — auditoría editorial integral, lotes 506–510
- Revisadas 100 fichas por idioma: 42 exclusiones ES y 42 EN; se conservaron 58 ES y 58 EN. Se retiraron voces regionales, técnicas, históricas o poco frecuentes, sentidos de animales y plantas, duplicados y definiciones imprecisas.
- Índice reconstruido: 23.759 entradas ES y 22.089 EN. Se corrigió una fusión anterior que impedía localizar la ficha conservada «Desentumecer». Verificación focal correcta en los cinco lotes: ninguna exclusión sigue activa, todas las fichas conservadas tienen ruta de búsqueda y no hay rutas residuales para las voces retiradas. Build final: 260 archivos, 3 reescritos, 253,2 s.
- Ledger: 10.320 revisadas + 21.161 pendientes ES; 10.319 revisadas + 16.258 pendientes EN. Próximo cursor: ES «Desfibradora»; EN «Fundamentalism». Caché `sinonimia-v31`. Evidencia: `scripts/ingest/wip/apply-batch506.cjs` a `apply-batch510.cjs`, `repair-batch509-route.cjs` y verificación focal de índices.

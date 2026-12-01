// Interface do painel em português do Brasil e inglês.
const translations = {
  pageTitle: ['Análise de Scrap + Scrap 1500 — BR02', 'Scrap Analysis + Scrap 1500 — BR02'],
  navAnalysis: ['Análise de Scrap', 'Scrap Analysis'],
  languageLabel: ['Idioma do painel', 'Dashboard language'],
  lightTheme: ['Tema branco', 'Light theme'],
  darkTheme: ['Tema preto', 'Dark theme'],
  switchToLight: ['Mudar para o tema branco', 'Switch to light theme'],
  switchToDark: ['Mudar para o tema preto', 'Switch to dark theme'],
  mainTag: ['Centro BR02 · Depósito 7000 · Controle de Scrap', 'Plant BR02 · Storage Location 7000 · Scrap Control'],
  analysisHeading: ['Análise de <span>Scrap</span>', '<span>Scrap</span> Analysis'],
  mainIntro: [
    'Consolidação da movimentação de refugo por modelo de chassi, posto e motivo de defeito, cruzada com o saldo de estoque do depósito 7000, para apoio à decisão dos gestores de produção e qualidade.',
    'Scrap movements by chassis model, station and defect reason, matched against stock in storage location 7000 for production and quality teams.'
  ],
  loadingMain: ['CARREGANDO BASE...', 'LOADING DATA...'],
  loadingData: ['Carregando dados...', 'Loading data...'],
  periodSource: ['período automático pela coluna DATA SCRAP', 'period based on the scrap date column'],
  filterAriaLabel: ['Filtros do painel', 'Dashboard filters'],
  month: ['Mês', 'Month'],
  allMonths: ['Todos os meses', 'All months'],
  model: ['Modelo', 'Model'],
  allModels: ['Todos os modelos', 'All models'],
  partNumberPlaceholder: ['Digite o Part Number', 'Enter a part number'],
  clearFilters: ['Limpar filtros', 'Clear filters'],
  allScrap: ['Exibindo toda a base de scrap', 'Showing all scrap records'],
  filterSummaryAll: ['Exibindo toda a base — <b>{count}</b> lançamentos', 'Showing all records — <b>{count}</b> entries'],
  filterSummaryActive: ['Filtro ativo: {filters} — <b>{count}</b> de {total} lançamentos', 'Active filters: {filters} — <b>{count}</b> of {total} entries'],
  totalScrap: ['Scrap total no período', 'Total scrap in the period'],
  totalScrapCount: ['<b>{count}</b> lançamentos', '<b>{count}</b> entries'],
  totalScrapOne: ['<b>{count}</b> lançamento', '<b>{count}</b> entry'],
  classAKpiTitle: ['Scrap Classificação A (crítico)', 'Class A scrap (critical)'],
  classAShare: ['<b>{share}</b> do valor perdido em <b>{count}</b> lançamentos', '<b>{share}</b> of scrap value across <b>{count}</b> entries'],
  chassisProjectHeading: ['Scrap por modelo de chassi e projeto', 'Scrap by chassis model and project'],
  chassisProjectIntro: ['Distribuição do valor perdido por modelo e projeto.', 'Breakdown of scrap value by model and project.'],
  valueByModel: ['Valor de scrap por modelo', 'Scrap value by model'],
  barValueCaption: ['Passe o mouse para ver o valor exato em R$', 'Hover to see the exact value in R$'],
  valueByProject: ['Valor de scrap por projeto', 'Scrap value by project'],
  monthlyHeading: ['Evolução mensal do scrap', 'Monthly scrap trends'],
  monthlyIntro: ['Percentual de scrap e valor mensal em reais.', 'Scrap percentage and monthly value in Brazilian reais.'],
  monthlyPercentHeading: ['Percentual de scrap por mês', 'Monthly scrap percentage'],
  monthlyPercentCaption: ['Valor do scrap ÷ valor total da produção do mês', 'Scrap value ÷ total production value for the month'],
  monthlyValueHeading: ['Valor de scrap por mês', 'Monthly scrap value'],
  monthlyValueCaption: ['Valor total (R$) · passe o mouse sobre o mês para ver o valor exato', 'Total value (R$) · hover over a month to see the exact value'],
  monthlyValueSource: ['Aba Controle Scrap · mesmos filtros do total', 'Controle Scrap sheet · same filters as the total'],
  monthlyLoading: ['Aguardando lançamentos da aba Controle Scrap', 'Waiting for entries from the Controle Scrap sheet'],
  monthlyProductionSource: ['Produção da aba Percentual Mensal de Scrap', 'Production from the Percentual Mensal de Scrap sheet'],
  monthlyNoProduction: ['Sem valor de produção para calcular o percentual neste recorte.', 'No production value to calculate the percentage for this selection.'],
  monthlyMissingProduction: ['O percentual aparece nos meses com valor de produção.', 'Percentages are shown for months with a production value.'],
  monthlyUndated: ['{value} em {entries} fora do gráfico.', '{value} across {entries} outside the chart.'],
  monthlyNoData: ['Sem dados mensais disponíveis para este recorte.', 'No monthly data for this selection.'],
  highestPercent: ['Maior percentual em {month} ({value})', 'Highest percentage in {month} ({value})'],
  highestValue: ['Maior valor em {month} ({value})', 'Highest value in {month} ({value})'],
  scrapPercent: ['% Scrap', 'Scrap %'],
  scrapValue: ['Valor do scrap', 'Scrap value'],
  monthlyProductionValue: ['Valor total da produção do mês', 'Total production value for the month'],
  notReported: ['não informado', 'not available'],
  defectsHeading: ['Motivos de defeito e ranking de postos', 'Defect reasons and station ranking'],
  defectsIntro: ['Valor de scrap por motivo de defeito e posto.', 'Scrap value by defect reason and station.'],
  topDefects: ['Maiores motivos de defeito', 'Top defect reasons'],
  classHeading: ['Distribuição por classificação', 'Breakdown by classification'],
  classCaption: ['A = crítico · B = intermediário · C = leve/recorrente', 'A = critical · B = moderate · C = minor/recurring'],
  classA: ['A — crítico', 'A — critical'],
  classB: ['B — intermediário', 'B — moderate'],
  classC: ['C — leve/recorrente', 'C — minor/recurring'],
  stationHeading: ['Ranking de postos por valor de scrap', 'Station ranking by scrap value'],
  stationCaption: ['Maior valor total de scrap primeiro (R$)', 'Highest total scrap value first (R$)'],
  station: ['Posto {number}', 'Station {number}'],
  battery: ['Bateria', 'Battery'],
  itemsHeading: ['Itens com maior valor refugado', 'Highest-value scrapped items'],
  itemsIntro: ['10 códigos que mais pesaram no valor total de scrap do período.', 'Top 10 part numbers by scrap value in the period.'],
  code: ['Código', 'Part number'],
  description: ['Descrição', 'Description'],
  quantityShort: ['Qtd', 'Qty'],
  valueBrl: ['Valor (R$)', 'Value (R$)'],
  topProjectSummary: [
    '{projects} representam {share} do valor total.',
    '{projects} account for {share} of the total value.'
  ],
  topSingleProjectSummary: [
    '{projects} representa {share} do valor total.',
    '{projects} accounts for {share} of the total value.'
  ],
  topModelSummary: ['{model} concentra {share} do valor perdido.', '{model} accounts for {share} of the scrap value.'],
  noScrapForFilter: ['Nenhum lançamento encontrado para o recorte exibido.', 'No scrap records for this selection.'],
  noDefectForFilter: ['Nenhum motivo ou posto encontrado para o recorte exibido.', 'No defect reasons or stations for this selection.'],
  topDefectSummary: [
    '{reason} é o motivo de maior impacto financeiro. {station} lidera em valor ({value}).',
    '{reason} has the highest financial impact. {station} has the highest scrap value ({value}).'
  ],
  actionHeading: ['Plano de ação — postos críticos', 'Action plan for critical stations'],
  actionIntro: ['Ações priorizadas para os 6 postos que mais geram valor de scrap.', 'Priority actions for the six stations with the highest scrap value.'],
  actionCause: [
    '<b>{reason}</b> responde por {share} do valor do posto ({value}), com maior concentração no chassi {model}.',
    '<b>{reason}</b> accounts for {share} of the station’s scrap value ({value}), with the highest share in chassis model {model}.'
  ],
  suggestedOwner: ['Responsável sugerido: {owner}', 'Suggested owner: {owner}'],
  ownerManufacturingQuality: ['Manufatura + Qualidade', 'Manufacturing + Quality'],
  ownerSupplier: ['Qualidade + Suprimentos', 'Quality + Procurement'],
  ownerDebug: ['Engenharia de Processo', 'Process Engineering'],
  ownerAssembly: ['Manufatura + Engenharia de Processo', 'Manufacturing + Process Engineering'],
  ownerOxidation: ['Qualidade + Logística', 'Quality + Logistics'],
  actionRootCause: ['Validar a causa raiz dos itens de maior valor e reincidência no posto.', 'Verify the root cause for the highest-value and most frequent failures at the station.'],
  actionWorkStandard: ['Revisar padrão de trabalho, ferramental e condições de montagem relacionadas ao defeito.', 'Review work standards, tooling and assembly conditions related to the defect.'],
  actionWeekly: ['Acompanhar semanalmente valor e quantidade de scrap após a ação corretiva.', 'Track scrap value and quantity weekly after corrective action.'],
  actionSupplierReport: ['Abrir não-conformidade para os itens reincidentes e cobrar análise de causa do fornecedor.', 'Open a nonconformance report for recurring issues and request a root-cause analysis from the supplier.'],
  actionReceiving: ['Reforçar a inspeção de recebimento nos códigos de maior risco.', 'Increase incoming inspection for higher-risk part numbers.'],
  actionSupplierTracking: ['Acompanhar reincidência por lote/fornecedor após a contenção.', 'Track recurrence by batch and supplier after containment.'],
  actionTestAudit: ['Auditar o procedimento de teste/debugging e os critérios de aceite do posto.', 'Audit the station’s test and debugging procedure and its acceptance criteria.'],
  actionTestEquipment: ['Verificar calibração, setup, software e conexões dos equipamentos de teste.', 'Check calibration, setup, software and connections on test equipment.'],
  actionTraceRejects: ['Rastrear os itens reprovados por lote, modelo e turno para isolar a causa.', 'Trace rejected parts by batch, model and shift to isolate the cause.'],
  actionAssembly: ['Revisar método de montagem, ferramental, torque e pontos de contato que podem danificar o componente.', 'Review the assembly method, tooling, torque and contact points that could damage the component.'],
  actionTraining: ['Reforçar instrução de trabalho e treinamento para os itens mais reincidentes.', 'Update work instructions and reinforce training for the most frequent failures.'],
  actionHandling: ['Avaliar embalagem e movimentação interna antes da chegada ao posto.', 'Review packaging and internal handling before parts arrive at the station.'],
  actionMoisture: ['Identificar a origem de umidade/exposição e segregar os lotes afetados.', 'Identify the source of moisture or exposure and segregate affected batches.'],
  actionStorage: ['Revisar embalagem, armazenamento e tempo de permanência do componente.', 'Review packaging, storage conditions and component dwell time.'],
  actionContainment: ['Monitorar reincidência após a contenção.', 'Monitor recurrence after containment.'],
  stockTag: ['Centro BR02 · Depósito 1500 · Google Sheets', 'Plant BR02 · Storage Location 1500 · Google Sheets'],
  stockIntro: [
    'Resumo automático da aba <b>saldo 1500</b>, com valor total, quantidade total, quantidade de códigos e materiais de maior valor.',
    'Summary of the <b>saldo 1500</b> sheet with total stock value, total quantity, unique materials and the highest-value parts.'
  ],
  stockValue: ['Valor total · saldo 1500', 'Total value · stock 1500'],
  stockValueHelp: ['soma da coluna Val.utiliz.livre', 'sum of the unrestricted-use value column'],
  stockQuantity: ['Quantidade total · saldo 1500', 'Total quantity · stock 1500'],
  stockQuantityHelp: ['soma da coluna Utilização livre', 'sum of the unrestricted-use quantity column'],
  stockCodes: ['Quantidade de códigos · saldo 1500', 'Unique material codes · stock 1500'],
  stockCodesHelp: ['materiais/códigos únicos', 'distinct materials'],
  stockItemsHeading: ['Peças com maior valor', 'Highest-value parts'],
  stockItemsIntro: ['Materiais da aba saldo 1500 ordenados do maior para o menor valor.', 'Materials from the saldo 1500 sheet, ordered by value.'],
  stockUnrestrictedQty: ['Qtd. livre', 'Unrestricted qty'],
  stockLoading: ['Carregando a aba saldo 1500...', 'Loading the saldo 1500 sheet...'],
  stockSync: ['Sincronizando com a aba saldo 1500...', 'Syncing the saldo 1500 sheet...'],
  stockRefreshed: [
    'Aba saldo 1500 atualizada · {rows} linhas válidas · {codes} códigos · {value} · {qty} unidades',
    'Stock 1500 updated · {rows} valid rows · {codes} materials · {value} · {qty} units'
  ],
  stockCached: ['{status} · última leitura salva', '{status} · last saved data'],
  stockUnavailable: ['Não foi possível atualizar saldo 1500.', 'Could not refresh stock 1500.'],
  stockSheetMissing: ['O arquivo importado não contém a aba saldo 1500.', 'The imported workbook has no saldo 1500 sheet.'],
  stockEmpty: ['Nenhum material encontrado na aba saldo 1500.', 'No materials found in the saldo 1500 sheet.'],
  stockEmptyUnavailable: ['Dados indisponíveis. Clique no período da análise para tentar novamente.', 'Stock data is unavailable. Click the analysis period to retry.'],
  missingMaterial: ['SEM MATERIAL', 'MATERIAL NOT SPECIFIED'],
  footerTitle: ['Clique para carregar a planilha SCRAP atualizada', 'Click to import an updated SCRAP workbook'],
  footer: ['Painel gerado a partir da planilha SCRAP · gráfico mensal conectado à aba percentual · Centro BR02', 'Dashboard based on the SCRAP workbook · monthly charts use the percentage sheet · Plant BR02'],
  invalidDateOne: ['{count} lançamento sem data válida', '{count} entry without a valid date'],
  invalidDateMany: ['{count} lançamentos sem data válida', '{count} entries without a valid date'],
  periodCoverage: ['período coberto pela base de dados', 'date range covered by the data'],
  localExcel: ['Excel local', 'Local Excel'],
  noDate: ['SEM DATA VÁLIDA', 'NO VALID DATES'],
  noEntries: ['BASE SEM LANÇAMENTOS', 'NO SCRAP RECORDS'],
  noValidScrapDate: ['nenhuma DATA SCRAP válida encontrada na base', 'no valid scrap dates found in the data'],
  waitingForEntries: ['aguardando lançamentos da base', 'waiting for scrap records'],
  sourceUnavailable: ['BASE INDISPONÍVEL', 'DATA UNAVAILABLE'],
  sourceScrap: ['Controle Scrap', 'Scrap Control'],
  source7000: ['saldo 7000', 'stock 7000'],
  sourceMonthly: ['mensal', 'monthly data'],
  source1500: ['saldo 1500', 'stock 1500'],
  syncAction: ['Atualizar dados do Google Sheets', 'Refresh Google Sheets data'],
  syncHint: ['clique no período para atualizar', 'click the period to refresh'],
  syncing: ['Sincronizando com Google Sheets...', 'Syncing with Google Sheets...'],
  syncRefreshed: ['Google Sheets atualizado às {time}', 'Google Sheets updated at {time}'],
  syncPartial: ['Atualização incompleta · {sources}', 'Partial update · {sources}'],
  syncRetained: ['Não foi possível concluir a atualização. Exibindo a última leitura disponível.', 'Could not refresh the data. Showing the last available data.'],
  syncPrevious: ['leitura anterior {date}', 'last read {date}'],
  syncNoData: ['sem dados', 'no data'],
  savedRead: ['Última leitura salva · {date}', 'Last saved data · {date}'],
  savedExcel: ['Excel local · {date}', 'Local Excel · {date}'],
  lastRead: ['Exibindo leitura anterior de {date}.', 'Showing data from {date}.'],
  checkSheetAccess: ['Verifique a conexão e o acesso à planilha.', 'Check the connection and access to the spreadsheet.'],
  monthlyError: ['Dados de produção mensal indisponíveis.', 'Monthly production data is unavailable.'],
  monthlyRetry: ['Atualize a base ou importe o Excel pelo rodapé.', 'Refresh the data or import a workbook from the footer.'],
  importing: ['Lendo {file}...', 'Reading {file}...'],
  excelLoaded: ['Excel: {file}', 'Excel: {file}'],
  excelMissingMonthly: ['Excel: {file} · sem valores mensais de produção', 'Excel: {file} · no monthly production values'],
  excelFailed: ['Falha ao importar Excel · exibindo a última leitura', 'Excel import failed · showing the last available data'],
  excelAlert: ['Não foi possível importar a planilha. {error}', 'Could not import the workbook. {error}'],
  excelUnavailable: ['A leitura de Excel está indisponível. Reabra o painel.', 'Excel import is unavailable. Reopen the dashboard.'],
  excelScrapSheetMissing: ['A planilha precisa conter a aba Controle Scrap.', 'The workbook must contain a sheet named Controle Scrap.'],
  invalidDataFormat: ['Formato inválido de dados.', 'Invalid data format.'],
  monthlyInvalid: ['A aba mensal não retornou valores de produção válidos.', 'The monthly sheet did not return any valid production values.'],
  columnsMissing: ['A aba retornada não contém as colunas esperadas.', 'The sheet does not contain the expected columns.'],
  readSheetFailed: ['Não foi possível ler a planilha. Verifique a conexão e o acesso.', 'Could not read the spreadsheet. Check the connection and access.'],
  chartLibraryError: ['Não foi possível carregar os gráficos. Reabra o painel.', 'Could not load the charts. Reopen the dashboard.'],
  navHistory: ['Histórico', 'History'],
  historyTag: ['Centro BR02 · Depósito 7000 · Todos os meses', 'Plant BR02 · Storage Location 7000 · All months'],
  historyHeading: ['Histórico de <span>Scrap</span>', 'Scrap <span>History</span>'],
  historyIntro: ['Todos os meses da base, do mais recente ao mais antigo, com valor, percentual sobre a produção e variação mês a mês.', 'Every month in the data, newest first, with value, share of production and month-over-month change.'],
  historyTotal: ['Scrap acumulado', 'Cumulative scrap'],
  historyAvg: ['Média mensal', 'Monthly average'],
  historyWorst: ['Mês com maior valor', 'Highest-value month'],
  historyAvgPct: ['% médio sobre a produção', 'Average % of production'],
  historyMonthsCount: ['{count} meses com dados', '{count} months with data'],
  historyAvgHelp: ['valor acumulado ÷ meses', 'cumulative value ÷ months'],
  historyPctHelp: ['scrap ÷ produção dos meses com valor de produção', 'scrap ÷ production for months with production data'],
  historyTableHeading: ['Todos os meses', 'All months'],
  historyTableIntro: ['Base completa, sem os filtros da Análise de Scrap.', 'Full data set, without the Scrap Analysis filters.'],
  historyMonth: ['Mês', 'Month'],
  historyEntries: ['Lançamentos', 'Entries'],
  historyQty: ['Qtd', 'Qty'],
  historyProduction: ['Produção (R$)', 'Production (R$)'],
  historyPct: ['% scrap', 'Scrap %'],
  historyChange: ['vs mês anterior', 'vs previous month'],
  historyClassA: ['Classe A (R$)', 'Class A (R$)'],
  historyTopStation: ['Posto líder', 'Top station'],
  historyTopReason: ['Motivo principal', 'Top reason'],
  historyExport: ['Exportar CSV', 'Export CSV'],
  historyEmpty: ['Sem meses para exibir ainda.', 'No months to show yet.'],
  historyTotalRow: ['Total', 'Total'],
  historyPctChartIntro: ['Percentual de scrap sobre a produção, mês a mês.', 'Scrap as a share of production, month by month.']
};

let pageLocale;
let localeFormats;
const LANGUAGE_KEY='scrapLanguage';

function configureLocale(locale){
  pageLocale=locale==='en-US' ? 'en-US' : 'pt-BR';
  localeFormats={
    decimal:new Intl.NumberFormat(pageLocale,{minimumFractionDigits:2,maximumFractionDigits:2}),
    integer:new Intl.NumberFormat(pageLocale,{maximumFractionDigits:0}),
    percent:new Intl.NumberFormat(pageLocale,{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2}),
    compact:new Intl.NumberFormat(pageLocale,{notation:'compact',maximumFractionDigits:1}),
    shortMonth:new Intl.DateTimeFormat(pageLocale,{month:'short'}),
    longMonth:new Intl.DateTimeFormat(pageLocale,{month:'long'}),
    timestamp:new Intl.DateTimeFormat(pageLocale,{dateStyle:'short',timeStyle:'medium'}),
    time:new Intl.DateTimeFormat(pageLocale,{hour:'2-digit',minute:'2-digit'}),
    list:new Intl.ListFormat(pageLocale)
  };
}

function t(key, values={}){
  const text=translations[key][pageLocale==='en-US' ? 1 : 0];
  return text.replace(/\{(\w+)\}/g,(_,name)=>values[name] ?? '');
}

function applyPageTranslations(){
  document.documentElement.lang=pageLocale;
  const languageSelect=document.getElementById('pageLanguage');
  if(languageSelect) languageSelect.value=pageLocale;
  document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-title], [data-i18n-aria-label], [data-i18n-placeholder]').forEach(el=>{
    const {i18n,i18nHtml,i18nTitle,i18nAriaLabel,i18nPlaceholder}=el.dataset;
    if(i18n) el.textContent=t(i18n);
    if(i18nHtml) el.innerHTML=t(i18nHtml);
    if(i18nTitle) el.title=t(i18nTitle);
    if(i18nAriaLabel) el.setAttribute('aria-label',t(i18nAriaLabel));
    if(i18nPlaceholder) el.placeholder=t(i18nPlaceholder);
  });
}

let savedLocale='pt-BR';
try{ savedLocale=localStorage.getItem(LANGUAGE_KEY)||savedLocale; }catch(_){}
configureLocale(savedLocale);
applyPageTranslations();

if (typeof Chart === 'undefined') {
  document.querySelectorAll('.card-canvas').forEach(el=>{
    el.textContent=t('chartLibraryError');
  });
  throw new Error('Chart.js não carregado');
}
if (typeof ChartDataLabels !== 'undefined') Chart.register(ChartDataLabels);
Chart.defaults.color = '#616771';
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.locale = pageLocale;
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.set('plugins.datalabels', {display:false});

const RED = '#e0313f';
const RED_DIM = 'rgba(217,4,41,0.42)';
const BLUE = '#2563eb';
const BLUE_DIM = 'rgba(37,99,235,0.45)';
const LIGHT_BLUE = '#38bdf8';
const ORANGE = '#f59e0b';
// Preenchimento em degradê: forte na linha, transparente na base.
function areaGradient(hex){
  return ctx=>{
    const {chart}=ctx; const area=chart.chartArea;
    if(!area) return hex+'22';
    const g=chart.ctx.createLinearGradient(0,area.top,0,area.bottom);
    g.addColorStop(0,hex+'55'); g.addColorStop(1,hex+'00');
    return g;
  };
}
const LIGHT_BLUE_FILL = areaGradient(LIGHT_BLUE);
const ORANGE_FILL = areaGradient(ORANGE);
// Eixo Y sem rótulos à esquerda: só as linhas de grade discretas.
const hiddenYAxis = {beginAtZero:true,grace:'12%',border:{display:false},grid:{color:'rgba(15,23,42,0.08)'},ticks:{display:false}};
const WHITE = '#111827';
const GREY = '#64748b';
const GRID = 'rgba(15,23,42,0.12)';

function fmtPctDisplay(v){
  const n=Number(v);
  return localeFormats.percent.format(Number.isFinite(n)?n:0);
}

function chartPct(chart,index){
  if(chart && Array.isArray(chart.$scrapPct) && Number.isFinite(chart.$scrapPct[index])) return chart.$scrapPct[index];
  const values=(chart?.data?.datasets?.[0]?.data||[]).map(Number);
  const total=values.reduce((a,v)=>a+(Number.isFinite(v)?v:0),0);
  const value=Number(values[index])||0;
  return total ? value/total : 0;
}

function applyChartTheme(){
  const dark=document.body.dataset.theme==='dark';
  const text=dark?'#e7edf6':'#233044';
  const muted=dark?'#bac5d4':'#465164';
  const grid=dark?'rgba(255,255,255,0.06)':'rgba(15,23,42,0.07)';
  const panel=dark?'#12151c':'#ffffff';
  Chart.defaults.color=muted;
  // Busca pelos IDs dos canvases para funcionar em todas as versões do
  // Chart.js (o registro interno pode ser objeto ou Map).
  const chartIds=['chartModelo','chartClass','chartTrend','chartTrendValue','chartMotivo','chartProjeto'];
  const instances=chartIds.map(id=>Chart.getChart(id)).filter(Boolean);
  instances.forEach(chart=>{
    if(chart.config.options?.plugins?.datalabels){
      chart.config.options.plugins.datalabels.color=chart.canvas?.id==='chartClass' ? '#fff' : text;
      chart.config.options.plugins.datalabels.textStrokeWidth=0;
    }
    if(chart.config.options?.plugins?.tooltip){
      const tooltip=chart.config.options.plugins.tooltip;
      tooltip.backgroundColor=dark?'rgba(24,28,37,0.96)':'rgba(255,255,255,0.98)';
      tooltip.borderColor=dark?'#2c3242':'#e3e8ef';
      tooltip.borderWidth=1;
      tooltip.cornerRadius=12;
      tooltip.padding=12;
      tooltip.boxPadding=6;
      tooltip.usePointStyle=true;
      tooltip.titleColor=text;
      tooltip.bodyColor=text;
      tooltip.footerColor=text;
    }
    if(chart.config.options?.scales){
      Object.values(chart.config.options.scales).forEach(scale=>{
        if(scale?.ticks) scale.ticks.color=muted;
        if(scale?.title) scale.title.color=muted;
        if(scale?.grid) scale.grid.color=scale.grid.display===false ? scale.grid.color : grid;
        if(scale?.border) scale.border.color=grid;
      });
    }
    if(chart.canvas?.id==='chartClass') chart.data.datasets[0].borderColor=panel;
    chart.update('none');
  });
}

function fmtBRL(v){
  return 'R$ '+localeFormats.decimal.format(v);
}

function fmtInt(v){
  return localeFormats.integer.format(Math.round(Number(v)||0));
}

function fmtCompactBRL(v){return 'R$ '+localeFormats.compact.format(v);}

const barAmountLabels = {
  display:'auto',
  anchor:'end',
  clamp:true,
  color:WHITE,
  font:{family:Chart.defaults.font.family,size:11,weight:'500'},
  formatter:fmtCompactBRL
};

/* ---------- MODELO ---------- */
new Chart(document.getElementById('chartModelo'), {
  type:'bar',
  data:{
    labels:[],
    datasets:[{
      label:t('valueBrl'),
      data:[],
      backgroundColor:[RED, BLUE, BLUE_DIM, GREY],
      borderRadius:10,
      borderSkipped:false,
      maxBarThickness:56
    }]
  },
  options:{
    layout:{padding:{top:28,right:18}},
    plugins:{
      legend:{display:false},
      tooltip:{callbacks:{label:c=>fmtBRL(c.parsed.y)}},
      datalabels:{...barAmountLabels,align:'top'}
    },
    scales:{
      x:{grid:{display:false}},
      y:{grid:{color:GRID},ticks:{callback:fmtCompactBRL}}
    }
  }
});

/* ---------- CLASSIFICAÇÃO ---------- */
new Chart(document.getElementById('chartClass'), {
  type:'doughnut',
  data:{
    labels:[t('classA'),t('classB'),t('classC')],
    datasets:[{
      data:[],
      backgroundColor:[RED, BLUE, '#94a3b8'],
      borderColor:'#ffffff',
      borderRadius:6,
      spacing:2,
      borderWidth:3
    }]
  },
  options:{
    cutout:'68%',
    plugins:{
      legend:{display:false},
      tooltip:{callbacks:{label:c=>c.label+': '+fmtBRL(c.parsed)+' · '+fmtPctDisplay(chartPct(c.chart,c.dataIndex))}},
      datalabels:{
        display:true,
        color:'#ffffff',
        font:{family:"'Inter'", size:16, weight:'700'},
        formatter:(v,ctx)=>fmtPctDisplay(chartPct(ctx.chart,ctx.dataIndex))
      }
    }
  }
});

/* ---------- TREND ---------- */
const formatMonthlyPercent = value => localeFormats.decimal.format(value)+'%';
const monthlyPadding = {top:24,left:8,right:24,bottom:4};
const monthlyTicks = {minRotation:0,maxRotation:0,padding:7,autoSkipPadding:2,font:{size:11,weight:'400'}};
const monthlyLabelFont = {family:Chart.defaults.font.family,size:11,weight:'500'};

new Chart(document.getElementById('chartTrend'), {
  type:'line',
  data:{
    labels:[],
    datasets:[{
      label:t('scrapPercent'),
      data:[],
      borderColor:LIGHT_BLUE,
      borderWidth:2,
      backgroundColor:LIGHT_BLUE_FILL,
      fill:true,
      tension:0.4,
      cubicInterpolationMode:'monotone',
      pointBackgroundColor:'#ffffff',
      pointBorderColor:LIGHT_BLUE,
      pointBorderWidth:2.5,
      pointRadius:4.5,
      pointHoverRadius:7
    }]
  },
  options:{
    layout:{padding:{...monthlyPadding}},
    plugins:{
      legend:{display:false},
      tooltip:{padding:10,titleFont:{weight:'500'},bodyFont:{weight:'400'},callbacks:{
        label:c=>{
          const entry=c.chart.$meta[c.dataIndex];
          return [
            t('scrapPercent')+': '+formatMonthlyPercent(c.parsed.y),
            t('scrapValue')+': '+fmtBRL(entry.valor),
            t('monthlyProductionValue')+': '+fmtBRL(entry.production)
          ];
        }
      }},
      datalabels:{
        display:'auto', anchor:'end', align:'top', offset:6, color:GREY,
        font:monthlyLabelFont,
        formatter:v=>v===null ? '' : formatMonthlyPercent(v)
      }
    },
    scales:{
      x:{offset:true,grid:{display:false},ticks:{...monthlyTicks}},
      y:{...hiddenYAxis}
    }
  }
});
new Chart(document.getElementById('chartTrendValue'), {
  type:'line',
  data:{
    labels:[],
    datasets:[{
      label:t('scrapValue'),
      data:[],
      borderColor:ORANGE,
      borderWidth:2,
      backgroundColor:ORANGE_FILL,
      fill:true,
      tension:0.4,
      cubicInterpolationMode:'monotone',
      pointBackgroundColor:'#ffffff',
      pointBorderColor:ORANGE,
      pointBorderWidth:2.5,
      pointRadius:5,
      pointHoverRadius:8
    }]
  },
  options:{
    layout:{padding:{...monthlyPadding,top:40,left:16,right:32}},
    interaction:{mode:'index',intersect:false},
    plugins:{
      legend:{display:false},
      tooltip:{padding:10,titleFont:{weight:'500'},bodyFont:{weight:'400'},callbacks:{
        label:c=>{
          const production=c.chart.$meta?.[c.dataIndex]?.production;
          return [
            t('scrapValue')+': '+fmtBRL(c.parsed.y),
            t('monthlyProductionValue')+': '+(production==null ? t('notReported') : fmtBRL(production))
          ];
        }
      }},
      datalabels:{
        display:'auto', anchor:'end', align:'top', offset:8, color:GREY,
        font:{...monthlyLabelFont,size:12,weight:'600'},
        formatter:(value,ctx)=>{
          if(value===null) return '';
          return ctx.chart.data.labels.length===1 ? fmtBRL(value) : fmtCompactBRL(value);
        }
      }
    },
    scales:{
      x:{offset:true,grid:{display:false},ticks:{...monthlyTicks}},
      y:{...hiddenYAxis}
    }
  }
});
/* ---------- MOTIVO ---------- */
new Chart(document.getElementById('chartMotivo'), {
  type:'bar',
  data:{
    labels:[],
    datasets:[{
      data:[],
      backgroundColor:[RED, RED, BLUE, GREY, GREY],
      borderRadius:8,
      borderSkipped:false,
      barThickness:20
    }]
  },
  options:{
    indexAxis:'y',
    layout:{padding:{right:92}},
    plugins:{
      legend:{display:false},
      tooltip:{callbacks:{label:c=>fmtBRL(c.parsed.x)}},
      datalabels:{...barAmountLabels,align:'right'}
    },
    scales:{
      x:{grid:{color:GRID},ticks:{maxRotation:0,callback:fmtCompactBRL}},
      y:{grid:{display:false}}
    }
  }
});



/* ---------- PROJETO ---------- */
new Chart(document.getElementById('chartProjeto'), {
  type:'bar',
  data:{
    labels:[],
    datasets:[{
      data:[],
      backgroundColor:RED,
      borderRadius:10,
      borderSkipped:false,
      maxBarThickness:44
    }]
  },
  options:{
    layout:{padding:{top:40,right:24}},
    plugins:{
      legend:{display:false},
      tooltip:{callbacks:{label:c=>fmtBRL(c.parsed.y)}},
      datalabels:{...barAmountLabels,align:'top',offset:ctx=>ctx.dataIndex%2 ? 17 : 4}
    },
    scales:{
      x:{grid:{display:false}},
      y:{grid:{color:GRID},ticks:{callback:fmtCompactBRL}}
    }
  }
});



/* ---------- ATUALIZAÇÃO DINÂMICA VIA EXCEL ----------
   Não altera o layout. Para atualizar: arraste a planilha SCRAP sobre a página
   ou clique no rodapé para selecionar o arquivo .xlsx/.xls. */
(function(){
  'use strict';

  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));


  // Não transforma texto inválido, células com erro ou vazias em um zero real.
  function numericValue(v){
    if(v===null || v===undefined || typeof v==='boolean') return null;
    if(typeof v==='number') return Number.isFinite(v) ? v : null;
    let text=String(v).trim().replace(/R\$|BRL/gi,'').replace(/[\s\u00a0%]/g,'');
    if(!text || /^#/.test(text)) return null;
    if(/^\(.*\)$/.test(text)) text='-'+text.slice(1,-1);
    if(text.includes(',')) text=text.replace(/\./g,'').replace(',','.');
    else if(/^[+-]?[1-9]\d{0,2}(?:\.\d{3})+$/.test(text)) text=text.replace(/\./g,'');
    if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
    const number=Number(text);
    return Number.isFinite(number) ? number : null;
  }
  function parseBRNumber(v){ return numericValue(v) ?? 0; }
  function normalizeText(v){ return v===null || v===undefined ? '' : String(v).trim(); }
  function normalized(v){ return normalizeText(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' '); }
  function escapeHTML(v){ return normalizeText(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  function validDate(year,month,day){
    const date=new Date(year,month,day);
    return year>=1900 && year<=2200 && date.getFullYear()===year && date.getMonth()===month && date.getDate()===day ? date : null;
  }
  function toDate(v){
    if(v instanceof Date) return Number.isFinite(v.getTime()) ? v : null;
    if(typeof v==='number'){
      // Números de 1 a 12 pertencem ao leitor de meses, não a datas de 1900.
      if(!Number.isFinite(v) || v<32 || v>109575) return null;
      const date=new Date(Date.UTC(1899,11,30)+Math.floor(v)*86400000);
      return validDate(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate());
    }
    const text=normalizeText(v);
    let match=text.match(/^(?:Date|datetime)\((\d{4}),\s*(\d{1,2}),\s*(\d{1,2})(?:,\s*\d+){0,4}\)$/i);
    if(match) return validDate(+match[1],+match[2],+match[3]);
    match=text.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2}|\d{4})(?:[ T].*)?$/);
    if(match) return validDate(+match[3]<100 ? 2000+(+match[3]) : +match[3],+match[2]-1,+match[1]);
    match=text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s].*)?$/);
    if(match) return validDate(+match[1],+match[2]-1,+match[3]);
    return null;
  }


  function group(rows, keyFn){
    const m=new Map();
    rows.forEach(r=>{
      const k=keyFn(r);
      if (k === '' || k === null || k === undefined) return;
      if(!m.has(k)) m.set(k, []);
      m.get(k).push(r);
    });
    return m;
  }

  function sum(rows, fn){ return rows.reduce((a,r)=>a+(Number(fn(r))||0),0); }
  function fmtPct(v){ return fmtPctDisplay(v); }



  function titleCaseReason(s){
    s=normalizeText(s).toLowerCase();
    return s.replace(/(^|\s)(\S)/g,(m,a,b)=>a+b.toUpperCase());
  }
  function postoLabel(v){
    const s=normalizeText(v);
    if(!s) return '';
    if(/^bateria$/i.test(s)) return t('battery');
    return t('station',{number:s.replace(/^posto\s+/i,'').replace(/\.0$/,'')});
  }
  function displayMonth(date,format){
    const month=format.format(date).replace(/\.$/,'');
    return month.charAt(0).toUpperCase()+month.slice(1);
  }
  function monthLabel(date){
    return displayMonth(date,localeFormats.shortMonth)+'/'+String(date.getFullYear()).slice(-2);
  }
  function fmtDateLong(date){
    const month=displayMonth(date,localeFormats.shortMonth).toUpperCase();
    const day=String(date.getDate()).padStart(2,'0');
    const year=date.getFullYear();
    return pageLocale==='en-US' ? month+' '+day+', '+year : day+' '+month+' '+year;
  }
  function fmtPercentSummary(value,maximumFractionDigits){
    return value.toLocaleString(pageLocale,{style:'percent',maximumFractionDigits});
  }

  // A aba mensal fornece o valor da produção. O scrap vem dos lançamentos filtrados.

  const monthNames=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  function monthAndYear(raw,defaultYear){
    const text=normalized(raw).replace(/\./g,'');
    if(/^\d{1,2}$/.test(text) && +text>=1 && +text<=12) return {month:+text-1,year:defaultYear};
    let match=text.match(/^(\d{4})[\/-](\d{1,2})$/);
    if(match && +match[2]>=1 && +match[2]<=12) return {month:+match[2]-1,year:+match[1]};
    match=text.match(/^(\d{1,2})[\/-](\d{4})$/);
    if(match && +match[1]>=1 && +match[1]<=12) return {month:+match[1]-1,year:+match[2]};
    const date=toDate(raw);
    if(date) return {month:date.getMonth(),year:date.getFullYear()};
    match=text.match(/^(janeiro|jan|fevereiro|fev|marco|mar|abril|abr|maio|mai|junho|jun|julho|jul|agosto|ago|setembro|set|september|sep|outubro|out|novembro|nov|dezembro|dez)(?:(?:\s+de\s+|[\s\/-]+)(\d{4}|\d{2}))?$/);
    if(!match) return null;
    const token=match[1].slice(0,3);
    const month=token==='sep' ? 8 : monthNames.indexOf(token);
    const year=match[2] ? (+match[2]<100 ? 2000+(+match[2]) : +match[2]) : defaultYear;
    return month>=0 && year>=1900 && year<=2200 ? {month,year} : null;
  }

  function monthlyProductionRows(rawRows,fallbackYear){
    const months=new Map();
    if(!Array.isArray(rawRows) || !rawRows.length) return months;
    const sourceKeys=Object.keys(rawRows[0]).filter(k=>!k.startsWith('__'));
    const matrix=rawRows.map(row=>sourceKeys.map(k=>row[k]));
    const productionHeading=/production|producao|valor.*chassi|total.*onibus/;
    const monthHeading=/^(mes|month|(?:19|20)\d{2})$/;
    const hasHeader=values=>{
      const names=values.map(normalized);
      return names.some(name=>productionHeading.test(name)) &&
        names.some(name=>monthHeading.test(name)||/^(qty|qtd|quantidade)$/.test(name));
    };
    const headerIndex=hasHeader(sourceKeys) ? -1 : matrix.findIndex(hasHeader);
    const keys=(headerIndex>=0 ? matrix[headerIndex] : sourceKeys).map(normalized);
    const productionIndex=keys.findIndex(key=>productionHeading.test(key));
    if(productionIndex<0 || keys.includes('data scrap')) return months;
    const monthIndex=Math.max(0,keys.findIndex(key=>monthHeading.test(key)));
    let year=Number(fallbackYear)||new Date().getFullYear();
    const headingValues=[...sourceKeys,...matrix.slice(0,headerIndex+1).flat()];
    const headingYear=headingValues.find(v=>/^(19|20)\d{2}$/.test(normalizeText(v)));
    if(headingYear) year=Number(headingYear);
    for(const row of matrix.slice(headerIndex+1)){
      const rawMonth=row[monthIndex];
      if(/^(19|20)\d{2}$/.test(normalizeText(rawMonth))){ year=Number(rawMonth); continue; }
      const month=monthAndYear(rawMonth,year);
      const production=numericValue(row[productionIndex]);
      if(!month || production===null) continue;
      const date=new Date(month.year,month.month,1);
      const key=monthKey(date);
      months.set(key,{date,production:production+(months.get(key)?.production??0)});
    }
    return months;
  }


  function dominant(rows, field, by='value'){
    const g=group(rows,r=>normalizeText(r[field]));
    let best={key:'—', value:-1, rows:[]};
    g.forEach((rr,k)=>{
      const v=by==='qtd' ? sum(rr,r=>r.__qtd) : sum(rr,r=>r.__valor);
      if(v>best.value) best={key:k,value:v,rows:rr};
    });
    return best;
  }

  function setChart(chartId, labels, values, colors, meta){
    const chart=Chart.getChart(chartId);
    if(!chart) return;
    chart.data.labels=labels;
    chart.data.datasets[0].data=values;
    const labelKey=chartId==='chartTrend' ? 'scrapPercent' : chartId==='chartTrendValue' ? 'scrapValue' : 'valueBrl';
    chart.data.datasets[0].label=t(labelKey);
    if(colors) chart.data.datasets[0].backgroundColor=colors;
    if(meta) chart.$meta=meta;
    chart.config.options.locale=pageLocale;
    chart.update('none');
  }

  let dashboardSource={scrapRows:[],saldoRows:[],percentualRows:[],sourceName:''};
  let preparedSource=null, preparedDateLimit=null, preparedRows=[];
  let sourceMode='google', dataGeneration=0, syncMessage=null;
  let overviewUnavailable=false, monthlyUnavailable=false;
  let monthlyPreparedSource=null, monthlyPreparedYear=null, monthlyPrepared=new Map();
  function monthlyProduction(){
    const years=preparedRows.map(r=>r.__date?.getFullYear()).filter(Number.isFinite);
    const year=years.length ? Math.max(...years) : new Date().getFullYear();
    if(monthlyPreparedSource!==dashboardSource.percentualRows || monthlyPreparedYear!==year){
      monthlyPreparedSource=dashboardSource.percentualRows; monthlyPreparedYear=year;
      monthlyPrepared=monthlyProductionRows(monthlyPreparedSource,year);
    }
    return monthlyPrepared;
  }
  function renderSyncMessage(){
    if(!syncMessage) return;
    const label=$('.hero-period .lbl');
    const message=syncMessage();
    if(label){ label.textContent=message+' · '+t('syncHint'); label.title=message; }
  }
  function showSyncMessage(render){
    syncMessage=render;
    renderSyncMessage();
  }

  function monthKey(d){
    if(!(d instanceof Date) || isNaN(d)) return '';
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  }

  function monthlyScrap(rows, monthDates, selectedMonth){
    const productionByMonth=monthlyProduction();
    const filteredByMonth=group(rows,row=>monthKey(row.__date));
    return [...monthDates.entries()]
      .filter(([key])=>selectedMonth==='all' || key===selectedMonth)
      .sort((a,b)=>a[1]-b[1])
      .map(([key,date])=>{
        const valor=sum(filteredByMonth.get(key)||[],row=>row.__valor);
        const production=productionByMonth.get(key)?.production??null;
        return {date,valor,production,pct:production>0 ? valor/production : null};
      });
  }

  function monthLabelLong(date){
    const separator=pageLocale==='en-US' ? ' ' : '/';
    return displayMonth(date,localeFormats.longMonth)+separator+date.getFullYear();
  }

  function fillSelect(select, options, allLabel){
    if(!select) return;
    const previous=select.value || 'all';
    select.replaceChildren(new Option(allLabel,'all'),...options.map(o=>new Option(o.label,o.value)));

    select.value=options.some(o=>o.value===previous) ? previous : 'all';
  }

  function updateFilterOptions(allRows){
    const monthSelect=$('#filterMonth');
    const modelSelect=$('#filterModel');
    const partInput=$('#filterPartNumber');
    const partList=$('#partNumberSuggestions');

    const monthsMap=new Map();
    allRows.forEach(r=>{
      if(r.__date){
        const key=monthKey(r.__date);
        if(key && !monthsMap.has(key)) monthsMap.set(key,new Date(r.__date.getFullYear(),r.__date.getMonth(),1));
      }
    });
    monthlyProduction().forEach(({date},key)=>monthsMap.set(key,date));
    const monthOptions=[...monthsMap.entries()]
      .sort((a,b)=>b[1]-a[1])
      .map(([value,date])=>({value,label:monthLabelLong(date)}));

    const modelOptions=[...new Set(allRows.map(r=>normalizeText(r['Modelo'])).filter(Boolean))]
      .sort((a,b)=>a.localeCompare(b,pageLocale,{numeric:true,sensitivity:'base'}))
      .map(value=>({value,label:value}));

    const partMap=new Map();
    allRows.forEach(r=>{
      const code=normalizeText(r['CÓDIGO']);
      if(!code) return;
      const desc=normalizeText(r['DESCRIÇÃO']);
      if(!partMap.has(code)) partMap.set(code,desc);
    });
    const partOptions=[...partMap.entries()]
      .sort((a,b)=>a[0].localeCompare(b[0],pageLocale,{numeric:true,sensitivity:'base'}))
      .map(([value,desc])=>({
        value,
        label:desc ? (value+' — '+desc) : value
      }));

    fillSelect(monthSelect,monthOptions,t('allMonths'));
    fillSelect(modelSelect,modelOptions,t('allModels'));

    if(partList){
      partList.replaceChildren(...partOptions.map(opt=>new Option(opt.label,opt.value)));
    }
    return monthsMap;
  }

  function applyDashboardFilters(allRows){
    const selectedMonth=$('#filterMonth')?.value || 'all';
    const selectedModel=$('#filterModel')?.value || 'all';
    const selectedPart=normalizeText($('#filterPartNumber')?.value).toLowerCase();

    return allRows.filter(r=>{
      const monthOk=selectedMonth==='all' || monthKey(r.__date)===selectedMonth;
      const modelOk=selectedModel==='all' || normalizeText(r['Modelo'])===selectedModel;

      const codigo=normalizeText(r['CÓDIGO']).toLowerCase();
      const descricao=normalizeText(r['DESCRIÇÃO']).toLowerCase();

      const partOk=!selectedPart ||
        codigo.includes(selectedPart) ||
        descricao.includes(selectedPart);

      return monthOk && modelOk && partOk;
    });
  }

  function updateFilterStatus(rows, allRows){
    const el=$('#filterStatus');
    if(!el) return;
    const monthSel=$('#filterMonth');
    const modelSel=$('#filterModel');
    const partInput=$('#filterPartNumber');
    const parts=[];
    if(monthSel && monthSel.value!=='all') parts.push('<b>'+escapeHTML(monthSel.options[monthSel.selectedIndex].text)+'</b>');
    if(modelSel && modelSel.value!=='all') parts.push('<b>'+escapeHTML(modelSel.options[modelSel.selectedIndex].text)+'</b>');
    if(partInput && normalizeText(partInput.value)) parts.push('<b>PN: '+escapeHTML(partInput.value)+'</b>');
    if(parts.length){
      el.innerHTML=t('filterSummaryActive',{filters:parts.join(' · '),count:fmtInt(rows.length),total:fmtInt(allRows.length)});
    }else{
      el.innerHTML=t('filterSummaryAll',{count:fmtInt(allRows.length)});
    }
  }

  function rerenderWithFilters(){
    updateDashboard(dashboardSource.scrapRows,dashboardSource.saldoRows,dashboardSource.sourceName,dashboardSource.percentualRows);
    renderSyncMessage();
  }

  function updateDashboard(scrapRows, saldoRows, sourceName, percentualRows=[]){
    dashboardSource={scrapRows,saldoRows,percentualRows:percentualRows||[],sourceName:sourceName||'base carregada'};

    const tomorrow=new Date();
    const dateLimit=tomorrow.setHours(24,0,0,0);
    if(preparedSource!==scrapRows || preparedDateLimit!==dateLimit){
      preparedSource=scrapRows;
      preparedDateLimit=dateLimit;
      preparedRows=canonicalRows(scrapRows).filter(r=>normalizeText(r['Modelo']) || normalizeText(r['CÓDIGO']))
        .map(r=>{
          const date=toDate(r['DATA SCRAP']);
          return {...r,
            __qtd:parseBRNumber(r['QTD']),
            __valor:parseBRNumber(r['VALOR TOTAL']),
            __unit:parseBRNumber(r['VALOR UNIT']),
            __date:date && date.getTime()<dateLimit ? date : null
          };
        });
    }
    const allRows=preparedRows;


    const monthDates=updateFilterOptions(allRows);
    const rows=applyDashboardFilters(allRows);
    updateFilterStatus(rows,allRows);



    const totalValor=sum(rows,r=>r.__valor);
    const totalLanc=rows.length;


    const classA=rows.filter(r=>normalizeText(r['CLASSIFICAÇÃO']).toUpperCase()==='A');
    const classAValor=sum(classA,r=>r.__valor);

    // KPI row
    const kpis=$$('#mainView .kpi');
    if(kpis.length>=2){
      kpis[0].querySelector('.num').textContent=fmtBRL(totalValor);
      kpis[0].querySelector('.sub').innerHTML=t(totalLanc===1?'totalScrapOne':'totalScrapCount',{count:fmtInt(totalLanc)});
      kpis[1].querySelector('.num').textContent=fmtBRL(classAValor);
      kpis[1].querySelector('.sub').innerHTML=t('classAShare',{share:fmtPct(totalValor?classAValor/totalValor:0),count:fmtInt(classA.length)});
    }

    // O cabeçalho indica a cobertura da base completa pela coluna DATA SCRAP.
    const dates=allRows
      .map(r=>r.__date)
      .filter(d=>d instanceof Date && !isNaN(d))
      .sort((a,b)=>a-b);

    const periodEl=$('.hero-period .num');
    const periodLbl=$('.hero-period .lbl');
    const dateStatus=$('.hero-period .date-status');
    const undated=allRows.length-dates.length;
    if(dateStatus){
      dateStatus.textContent=undated ? t(undated===1?'invalidDateOne':'invalidDateMany',{count:fmtInt(undated)}) : '';
    }

    if(dates.length){
      const firstDate=dates[0];
      const lastDate=dates[dates.length-1];
      if(periodEl) periodEl.textContent=fmtDateLong(firstDate)+' → '+fmtDateLong(lastDate);
      if(periodLbl) periodLbl.textContent=t('periodCoverage')+' · '+(sourceMode==='google'?'Google Sheets':t('localExcel'));
    } else {
      if(periodEl) periodEl.textContent=t(allRows.length?'noDate':'noEntries');
      if(periodLbl) periodLbl.textContent=t(allRows.length?'noValidScrapDate':'waitingForEntries');
    }

    // Modelo
    const gm=group(rows,r=>normalizeText(r['Modelo']));
    const modelos=[...gm.entries()].map(([k,rr])=>({k,valor:sum(rr,r=>r.__valor)})).sort((a,b)=>b.valor-a.valor);
    const modelColors=modelos.map((x,i)=>[RED,BLUE,BLUE_DIM,GREY,'#7a1c24','#1b3a7a'][i%6]);
    setChart('chartModelo',modelos.map(x=>x.k),modelos.map(x=>x.valor),modelColors);

    // Classificação
    const classes=['A','B','C'];
    const classAgg=classes.map(c=>{
      const rr=rows.filter(r=>normalizeText(r['CLASSIFICAÇÃO']).toUpperCase()===c);
      const valor=sum(rr,r=>r.__valor);
      return {c,rr,valor,pct:totalValor?valor/totalValor:0};
    });
    const chartClass=Chart.getChart('chartClass');
    if(chartClass){
      chartClass.data.labels=[t('classA'),t('classB'),t('classC')];
      chartClass.data.datasets[0].data=classAgg.map(x=>x.valor);
      chartClass.$scrapPct=classAgg.map(x=>x.pct);
      chartClass.config.options.locale=pageLocale;
      chartClass.update('none');
    }
    const legend=$('#chartClass')?.closest('.card')?.querySelector('.legend');
    if(legend){
      const names={A:'A',B:'B',C:'C'};
      const dot=['var(--red)','var(--blue)','var(--grey)'];
      legend.innerHTML=classAgg.map((x,i)=>'<span class="chip"><span class="dot" style="background:'+dot[i]+'"></span>'+names[x.c]+' — '+fmtPct(x.pct)+' · '+fmtBRL(x.valor)+'</span>').join('');
    }


    // O cartão e os gráficos mensais usam o mesmo recorte de lançamentos.
    const selectedMonth=$('#filterMonth')?.value || 'all';
    const detailsReady=Boolean(sourceTimes.scrapRows || scrapRows.length);
    const months=detailsReady ? monthlyScrap(rows,monthDates,selectedMonth) : [];
    const monthLabels=months.map(x=>monthLabel(x.date));
    // O percentual fica na aba Histórico e usa a base completa, sem filtros.
    const historyMonths=detailsReady ? monthlyScrap(allRows,monthDates,'all') : [];
    setChart('chartTrend',historyMonths.map(x=>monthLabel(x.date)),historyMonths.map(x=>x.pct===null?null:x.pct*100),null,historyMonths);
    setChart('chartTrendValue',monthLabels,months.map(x=>x.valor),null,months);
    const trendDesc=$('#chartTrendValue')?.closest('section')?.querySelector('.sec-head .desc');
    const productionNote=$('#monthlyProductionNote');
    const valueNote=$('#monthlyValueNote');
    const withPct=months.filter(x=>Number.isFinite(x.pct));
    const worstPct=withPct.reduce((a,b)=>!a||b.pct>a.pct?b:a,null);
    const highestValue=months.reduce((a,b)=>!a||b.valor>a.valor?b:a,null);
    if(trendDesc){
      const highlights=[];
      if(worstPct) highlights.push(t('highestPercent',{month:monthLabel(worstPct.date),value:fmtPct(worstPct.pct)}));
      if(highestValue) highlights.push(t('highestValue',{month:monthLabel(highestValue.date),value:fmtBRL(highestValue.valor)}));
      trendDesc.textContent=highlights.length ? highlights.join(' · ') : t('monthlyNoData');
    }
    if(productionNote){
      let detail=t('monthlyProductionSource');
      const histPct=historyMonths.filter(x=>Number.isFinite(x.pct));
      if(historyMonths.length && !histPct.length) detail=t('monthlyNoProduction');
      else if(histPct.length<historyMonths.length) detail+=' · '+t('monthlyMissingProduction');
      productionNote.textContent=detailsReady ? detail : t('monthlyLoading');
    }
    if(valueNote){
      const notes=[t(detailsReady?'monthlyValueSource':'monthlyLoading')];
      const withoutDate=rows.filter(row=>!row.__date);
      if(withoutDate.length){
        const count=withoutDate.length;
        const entries=t(count===1?'invalidDateOne':'invalidDateMany',{count:fmtInt(count)});
        notes.push(t('monthlyUndated',{entries,value:fmtBRL(sum(withoutDate,row=>row.__valor))}));
      }
      valueNote.textContent=notes.join(' · ');
    }


    // Motivos
    const gd=group(rows,r=>titleCaseReason(r['DESCRIÇÃO DO DEFEITO']));
    const motivos=[...gd.entries()].map(([k,rr])=>({k,valor:sum(rr,r=>r.__valor)})).sort((a,b)=>b.valor-a.valor).slice(0,8);
    const reasonColors=motivos.map((x,i)=>i<2?RED:(i===2?BLUE:GREY));
    setChart('chartMotivo',motivos.map(x=>x.k),motivos.map(x=>x.valor),reasonColors);

    // Ranking de postos por valor de scrap.
    const gp=group(rows,r=>postoLabel(r['POSTO']));
    const postos=[...gp.entries()].map(([k,rr])=>{
      const domR=dominant(rr,'DESCRIÇÃO DO DEFEITO','value');
      const domM=dominant(rr,'Modelo','value');
      const valor=sum(rr,r=>r.__valor);
      return {nome:k,valor,meta:titleCaseReason(domR.key)+' · '+domM.key,rows:rr};
    }).sort((a,b)=>b.valor-a.valor);
    const rankEl=$('#rankPostos');
    if(rankEl){
      rankEl.innerHTML='';
      const maxValue=postos[0]?.valor||0;
      postos.forEach((p,i)=>{
        const li=document.createElement('li');
        const barWidth=maxValue>0 ? 100*Math.max(0,p.valor)/maxValue : 0;
        li.innerHTML=`
          <div class="pos mono">${String(i+1).padStart(2,'0')}</div>
          <div><div class="rname">${escapeHTML(p.nome)}</div><div class="rmeta">${escapeHTML(p.meta)}</div></div>
          <div class="rval">${fmtBRL(p.valor)}</div>
          <div class="bar-track"><div class="bar-fill" style="width:${barWidth.toFixed(1)}%"></div></div>`;
        rankEl.appendChild(li);
      });
    }

    // Top itens
    const gi=group(rows,r=>normalizeText(r['CÓDIGO']));
    const itens=[...gi.entries()].map(([codigo,rr])=>{
      const valor=sum(rr,r=>r.__valor);
      return {codigo,desc:normalizeText(rr.find(x=>normalizeText(x['DESCRIÇÃO']))?.['DESCRIÇÃO']),qtd:sum(rr,r=>r.__qtd),valor};
    }).sort((a,b)=>b.valor-a.valor).slice(0,10);
    const tbl=$('#tblItens');
    if(tbl){
      tbl.innerHTML='';
      itens.forEach(it=>{
        const tr=document.createElement('tr');
        tr.innerHTML=`<td class="mono">${escapeHTML(it.codigo)}</td><td>${escapeHTML(it.desc)}</td><td class="num-cell">${fmtInt(it.qtd)}</td><td class="num-cell">${fmtBRL(it.valor)}</td>`;
        tbl.appendChild(tr);
      });
    }

    // Projeto
    const gj=group(rows,r=>normalizeText(r['PROJETO']));
    const projetos=[...gj.entries()].map(([k,rr])=>({k,valor:sum(rr,r=>r.__valor)})).sort((a,b)=>b.valor-a.valor);
    setChart('chartProjeto',projetos.map(x=>x.k),projetos.map(x=>x.valor));
    const projDesc=$('#chartProjeto')?.closest('section')?.querySelector('.sec-head .desc');
    let topProjetoTexto='';
    if(projDesc && projetos.length){
      const topProjects=projetos.slice(0,2);
      const share=topProjects.reduce((a,x)=>a+x.valor,0)/(totalValor||1);
      topProjetoTexto=t(topProjects.length===1?'topSingleProjectSummary':'topProjectSummary',{
        projects:localeFormats.list.format(topProjects.map(x=>x.k)),share:fmtPercentSummary(share,0)
      });
      projDesc.textContent=topProjetoTexto;
    }

    // Section summary texts
    const sec1=$('#chartModelo')?.closest('section')?.querySelector('.sec-head .desc');
    if(sec1 && !modelos.length) sec1.textContent=t('noScrapForFilter');
    if(sec1 && modelos.length){
      const modeloTxt=t('topModelSummary',{model:modelos[0].k,share:fmtPercentSummary(modelos[0].valor/(totalValor||1),1)});
      sec1.textContent=topProjetoTexto ? modeloTxt+' '+topProjetoTexto : modeloTxt;
    }
    const secMot=$('#chartMotivo')?.closest('section')?.querySelector('.sec-head .desc');
    if(secMot && (!motivos.length || !postos.length)) secMot.textContent=t('noDefectForFilter');
    if(secMot && motivos.length && postos.length){
      secMot.textContent=t('topDefectSummary',{reason:motivos[0].k,station:postos[0].nome,value:fmtBRL(postos[0].valor)});
    }


    // Plano de ação: mantém a mesma estrutura visual, mas recalcula os 6 postos de maior valor.
    const topValor=postos.slice(0,6);
    const actionGrid=$('#actionGrid');
    if(actionGrid){
      actionGrid.innerHTML='';
      topValor.forEach((p,idx)=>{
        const dr=dominant(p.rows,'DESCRIÇÃO DO DEFEITO','value');
        const dm=dominant(p.rows,'Modelo','value');
        const pct=p.valor?dr.value/p.valor:0;
        const reason=titleCaseReason(dr.key);
        let owner='ownerManufacturingQuality';
        let actions=['actionRootCause','actionWorkStandard','actionWeekly'];
        if(/fornecedor/i.test(reason)){
          owner='ownerSupplier';
          actions=['actionSupplierReport','actionReceiving','actionSupplierTracking'];
        } else if(/debug/i.test(reason)){
          owner='ownerDebug';
          actions=['actionTestAudit','actionTestEquipment','actionTraceRejects'];
        } else if(/montagem|danificado/i.test(reason)){
          owner='ownerAssembly';
          actions=['actionAssembly','actionTraining','actionHandling'];
        } else if(/oxida/i.test(reason)){
          owner='ownerOxidation';
          actions=['actionMoisture','actionStorage','actionContainment'];
        }
        const cause=t('actionCause',{reason:escapeHTML(reason),share:fmtPercentSummary(pct,0),value:fmtBRL(dr.value),model:escapeHTML(dm.key||'—')});
        const div=document.createElement('div');
        div.className='action-card'+(idx>=3?' prior-2':'');
        div.innerHTML=`
          <div class="a-head"><div class="a-posto">${escapeHTML(p.nome)}</div><div class="a-val mono">${fmtBRL(p.valor)}</div></div>
          <div class="a-cause">${cause}</div>
          <ul>${actions.map(key=>`<li>${t(key)}</li>`).join('')}</ul>
          <div class="a-owner">${t('suggestedOwner',{owner:t(owner)})}</div>`;
        actionGrid.appendChild(div);
      });
    }

    renderHistory(allRows,monthDates,detailsReady);
    renderSheetWarnings();
    console.info('Painel SCRAP atualizado a partir de:', sourceName || 'planilha carregada');
  }

  // ---------- ABA HISTÓRICO: TODOS OS MESES, BASE COMPLETA ----------
  let historyRows=[];
  function renderHistory(allRows,monthDates,ready){
    const production=monthlyProduction();
    const byMonth=group(allRows,r=>monthKey(r.__date));
    const months=ready ? [...monthDates.entries()].sort((a,b)=>a[1]-b[1]).map(([key,date])=>{
      const rr=byMonth.get(key)||[];
      const valor=sum(rr,r=>r.__valor);
      const prod=production.get(key)?.production??null;
      const posto=[...group(rr,r=>postoLabel(r['POSTO'])).entries()].map(([k,x])=>({k,v:sum(x,r=>r.__valor)})).sort((a,b)=>b.v-a.v)[0];
      const motivo=dominant(rr,'DESCRIÇÃO DO DEFEITO','value');
      return {
        key,date,valor,entries:rr.length,qtd:sum(rr,r=>r.__qtd),
        production:prod,pct:prod>0?valor/prod:null,
        classA:sum(rr.filter(r=>normalizeText(r['CLASSIFICAÇÃO']).toUpperCase()==='A'),r=>r.__valor),
        posto:posto?.k||'—',motivo:rr.length?titleCaseReason(motivo.key):'—'
      };
    }) : [];
    months.forEach((m,i)=>{
      const prev=months[i-1];
      m.change=prev && prev.valor>0 ? (m.valor-prev.valor)/prev.valor : null;
    });
    historyRows=months;

    const withData=months.filter(m=>m.entries>0);
    const total=sum(months,m=>m.valor);
    const worst=months.reduce((a,b)=>!a||b.valor>a.valor?b:a,null);
    const pctMonths=months.filter(m=>m.pct!==null);
    const pctAvg=pctMonths.length ? sum(pctMonths,m=>m.valor)/sum(pctMonths,m=>m.production) : null;
    const set=(id,text)=>{const el=document.getElementById(id); if(el) el.textContent=text;};
    const setHtml=(id,html)=>{const el=document.getElementById(id); if(el) el.innerHTML=html;};
    set('histTotal',fmtBRL(total));
    setHtml('histTotalSub',t('historyMonthsCount',{count:'<b>'+fmtInt(withData.length)+'</b>'}));
    set('histAvg',fmtBRL(withData.length?total/withData.length:0));
    set('histWorst',worst&&worst.valor>0?monthLabelLong(worst.date):'—');
    set('histWorstSub',worst&&worst.valor>0?fmtBRL(worst.valor):'');
    set('histPct',pctAvg===null?'—':fmtPct(pctAvg));

    const tbody=document.getElementById('historyTable');
    const tfoot=document.getElementById('historyTotal');
    if(!tbody) return;
    if(!months.length){
      tbody.innerHTML='<tr><td colspan="10" class="empty-cell">'+t(ready?'historyEmpty':'loadingData')+'</td></tr>';
      if(tfoot) tfoot.innerHTML='';
      return;
    }
    const maxValor=Math.max(...months.map(m=>m.valor),0)||1;
    tbody.innerHTML=[...months].reverse().map(m=>{
      let change='<span class="chg flat">—</span>';
      if(m.change!==null){
        const up=m.change>0;
        change='<span class="chg '+(up?'up':'down')+'">'+(up?'▲ ':'▼ ')+fmtPercentSummary(Math.abs(m.change),0)+'</span>';
      }
      const share=(100*Math.max(0,m.valor)/maxValor).toFixed(1);
      return '<tr>'+
        '<td class="month-cell">'+escapeHTML(monthLabelLong(m.date))+'</td>'+
        '<td class="num-cell">'+fmtInt(m.entries)+'</td>'+
        '<td class="num-cell">'+fmtInt(m.qtd)+'</td>'+
        '<td class="num-cell value-cell"><span class="value-bar" style="--w:'+share+'%"></span><span>'+fmtBRL(m.valor)+'</span></td>'+
        '<td class="num-cell">'+(m.production===null?'<span class="muted">—</span>':fmtBRL(m.production))+'</td>'+
        '<td class="num-cell">'+(m.pct===null?'<span class="muted">—</span>':'<span class="pill">'+fmtPct(m.pct)+'</span>')+'</td>'+
        '<td class="num-cell">'+change+'</td>'+
        '<td class="num-cell">'+fmtBRL(m.classA)+'</td>'+
        '<td>'+escapeHTML(m.posto)+'</td>'+
        '<td>'+escapeHTML(m.motivo)+'</td>'+
      '</tr>';
    }).join('');
    if(tfoot){
      const prodTotal=sum(months.filter(m=>m.production!==null),m=>m.production);
      tfoot.innerHTML='<tr><td>'+t('historyTotalRow')+'</td>'+
        '<td class="num-cell">'+fmtInt(sum(months,m=>m.entries))+'</td>'+
        '<td class="num-cell">'+fmtInt(sum(months,m=>m.qtd))+'</td>'+
        '<td class="num-cell">'+fmtBRL(total)+'</td>'+
        '<td class="num-cell">'+(prodTotal?fmtBRL(prodTotal):'—')+'</td>'+
        '<td class="num-cell">'+(pctAvg===null?'—':fmtPct(pctAvg))+'</td>'+
        '<td></td><td class="num-cell">'+fmtBRL(sum(months,m=>m.classA))+'</td><td></td><td></td></tr>';
    }
  }

  function exportHistoryCsv(){
    if(!historyRows.length) return;
    const head=['historyMonth','historyEntries','historyQty','valueBrl','historyProduction','historyPct','historyChange','historyClassA','historyTopStation','historyTopReason'].map(k=>t(k));
    const num=v=>v===null||v===undefined?'':String(Math.round(v*100)/100).replace('.',pageLocale==='en-US'?'.':',');
    const sep=pageLocale==='en-US'?',':';';
    const cell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
    const lines=[head.map(cell).join(sep),...[...historyRows].reverse().map(m=>[
      monthLabelLong(m.date),m.entries,num(m.qtd),num(m.valor),num(m.production),
      m.pct===null?'':num(m.pct*100),m.change===null?'':num(m.change*100),num(m.classA),m.posto,m.motivo
    ].map(cell).join(sep))];
    const blob=new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='historico_scrap_'+new Date().toISOString().slice(0,10)+'.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  document.getElementById('historyExport')?.addEventListener('click',exportHistoryCsv);

  // ---------- GOOGLE SHEETS: FONTES VALIDADAS E INDEPENDENTES ----------
  const GOOGLE_SHEET_ID='1qIpA0GfaiMTCAXgnsIbfPw2_WHB7d39Bg2d3zU1Gepo';
  const SCRAP_GID='2062087714';
  const PERCENTUAL_GID='1159080371';
  const GOOGLE_REFRESH_MS=60*1000;
  const CACHE_KEY='scrapDashboard:v2:'+GOOGLE_SHEET_ID;
  let googleUpdateRunning=false;
  let saldo1500Rows=[];
  let sourceTimes={};
  let saldo1500Message=()=>t('stockLoading');
  let saldo1500Empty='loadingData';

  function renderSaldo1500Message(){
    const status=$('#saldo1500Status');
    if(status) status.textContent=saldo1500Message();
  }
  function showSaldo1500Message(render){
    saldo1500Message=render;
    renderSaldo1500Message();
  }
  function renderSheetWarnings(){
    if(overviewUnavailable) $('.hero-period .num').textContent=t('sourceUnavailable');
    if(monthlyUnavailable){
      const previous=sourceTimes.percentualRows;
      const detail=previous ? t('lastRead',{date:localeFormats.timestamp.format(new Date(previous))}) : t('monthlyRetry');
      const productionNote=$('#monthlyProductionNote');
      if(productionNote) productionNote.textContent=t('monthlyError')+' '+detail;
    }
  }

  const columnAliases={
    'modelo':'Modelo','projeto':'PROJETO','data scrap':'DATA SCRAP','posto':'POSTO',
    'codigo':'CÓDIGO','part number':'CÓDIGO','descricao':'DESCRIÇÃO','qtd':'QTD','quantidade':'QTD',
    'valor unit':'VALOR UNIT','valor total':'VALOR TOTAL','descricao do defeito':'DESCRIÇÃO DO DEFEITO',
    'classificacao':'CLASSIFICAÇÃO','material':'Material','texto breve material':'Texto breve material',
    'texto breve do material':'Texto breve material','utilizacao livre':'Utilização livre',
    'val.utiliz.livre':'Val.utiliz.livre','val.utiliz.livre.':'Val.utiliz.livre'
  };
  function canonicalRows(rows){
    return (rows||[]).map(row=>{
      const result={};
      Object.entries(row||{}).forEach(([key,value])=>{
        if(!key.startsWith('__')) result[columnAliases[normalized(key)]||normalizeText(key)]=value;
      });
      return result;
    });
  }
  function hasColumns(rows,required){
    const keys=Object.keys(rows[0]||{}).map(normalized);
    return required.every(key=>keys.includes(normalized(key)));
  }
  function validateSource(rows,kind){
    if(!Array.isArray(rows)) throw new Error(t('invalidDataFormat'));
    if(kind==='monthly'){
      if(!monthlyProductionRows(rows,new Date().getFullYear()).size) throw new Error(t('monthlyInvalid'));
      return rows;
    }
    const result=canonicalRows(rows);
    const required=kind==='scrap' ? ['DATA SCRAP','CÓDIGO','QTD','VALOR TOTAL'] : ['Material','Utilização livre','Val.utiliz.livre'];
    if(!hasColumns(result,required)) throw new Error(t('columnsMissing'));
    // Remove somente linhas completamente vazias; uma linha com zero é válida.
    return result.filter(row=>Object.values(row).some(value=>value!==null && value!==undefined && normalizeText(value)!==''));
  }
  function gvizToRows(resp){
    if(!resp || resp.status!=='ok' || !resp.table){
      throw new Error(resp?.errors?.[0]?.detailed_message || t('readSheetFailed'));
    }
    const used=new Set();
    const cols=(resp.table.cols||[]).map((c,i)=>{
      const base=normalizeText(c.label)||normalizeText(c.id)||('COL_'+(i+1));
      let name=base;
      for(let suffix=2;used.has(name);suffix++) name=base+'_'+suffix;
      used.add(name); return name;
    });
    const rows=(resp.table.rows||[]).map(row=>{
      const result={};
      cols.forEach((key,i)=>{
        const cell=row?.c?.[i];
        // O valor formatado recupera textos em colunas com tipos misturados.
        result[key]=cell?.v ?? cell?.f ?? null;
      });
      return result;
    });
    // Mantém o esquema para distinguir uma aba vazia válida de uma aba errada.
    return rows.length ? rows : [Object.fromEntries(cols.map(key=>[key,null]))];
  }
  function loadGoogleSheetViaJsonp(target){
    return new Promise((resolve,reject)=>{
      const callbackName='__scrapGviz_'+Date.now()+'_'+Math.random().toString(36).slice(2);
      const script=document.createElement('script');
      let finished=false;
      const title=target.sheet||'Percentual Mensal de Scrap';
      const finish=(error,rows)=>{
        if(finished) return;
        finished=true; clearTimeout(timer);
        script.onerror=script.onload=null; script.remove();
        if(error){
          // Respostas atrasadas não devem gerar erros globais nem atualizar a base.
          window[callbackName]=()=>{};
          setTimeout(()=>{delete window[callbackName];},60000);
          reject(error);
        }else{ delete window[callbackName]; resolve(rows); }
      };
      window[callbackName]=resp=>{
        if(finished) return;
        try{finish(null,gvizToRows(resp));}catch(error){finish(error);}
      };
      const query=new URLSearchParams({
        tqx:'out:json;responseHandler:'+callbackName,headers:'1',_ : String(Date.now()),...target
      });
      script.src='https://docs.google.com/spreadsheets/d/'+GOOGLE_SHEET_ID+'/gviz/tq?'+query;
      script.async=true;
      script.onerror=()=>finish(new Error('Não foi possível acessar a aba '+title+'.'));
      script.onload=()=>{if(!finished)finish(new Error('A aba '+title+' não retornou dados. Verifique o acesso à planilha.'));};
      const timer=setTimeout(()=>finish(new Error('Tempo esgotado ao carregar '+title+'.')),15000);
      document.head.appendChild(script);
    });
  }
  async function loadValidatedSource(targets,kind){
    let lastError;
    for(const target of targets){
      try{return validateSource(await loadGoogleSheetViaJsonp(target),kind);}
      catch(error){lastError=error;}
    }
    throw lastError || new Error('Fonte indisponível.');
  }
  function cacheDashboard(){
    try{
      localStorage.setItem(CACHE_KEY,JSON.stringify({
        version:2,sourceMode,sourceTimes,savedAt:Date.now(),
        dashboard:dashboardSource,saldo1500Rows
      }));
    }catch(error){console.warn('Não foi possível guardar a última leitura neste navegador.',error.name);}
  }
  function restoreCache(){
    try{
      const cache=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');
      if(cache?.version!==2 || !cache.dashboard) return;
      const d=cache.dashboard;
      const validRows=value=>Array.isArray(value) && value.every(row=>row && typeof row==='object' && !Array.isArray(row));
      if(![d.scrapRows,d.saldoRows,d.percentualRows,cache.saldo1500Rows].every(validRows)) return;
      sourceMode=cache.sourceMode==='excel'?'excel':'google';
      sourceTimes=cache.sourceTimes||{};
      saldo1500Rows=cache.saldo1500Rows;
      updateDashboard(d.scrapRows,d.saldoRows,d.sourceName,d.percentualRows);
      if(sourceTimes.saldo1500){
        updateSaldo1500Panel(saldo1500Rows);
        const lastStockMessage=saldo1500Message;
        showSaldo1500Message(()=>t('stockCached',{status:lastStockMessage()}));
      }else if(sourceMode==='excel'){
        saldo1500Empty='stockEmpty';
        showSaldo1500Message(()=>t('stockSheetMissing'));
        updateSaldo1500Panel(saldo1500Rows,false);
      }
      const savedAt=new Date(cache.savedAt);
      const messageKey=sourceMode==='excel'?'savedExcel':'savedRead';
      showSyncMessage(()=>t(messageKey,{date:localeFormats.timestamp.format(savedAt)}));
    }catch(error){console.warn('Última leitura não pôde ser restaurada.',error.name);}
  }
  async function updateFromGoogleSheets(){
    if(googleUpdateRunning || sourceMode!=='google') return;
    googleUpdateRunning=true;
    overviewUnavailable=false;
    monthlyUnavailable=false;
    const generation=dataGeneration;
    const period=$('.hero-period');
    period?.setAttribute('aria-busy','true');
    showSyncMessage(()=>t('syncing'));
    showSaldo1500Message(()=>t('stockSync'));
    const jobs=[
      {key:'scrapRows',kind:'scrap',name:'sourceScrap',targets:[{gid:SCRAP_GID,range:'A:N'},{sheet:'Controle Scrap'}]},
      {key:'saldoRows',kind:'stock',name:'source7000',targets:[{sheet:'saldo 7000'}]},
      {key:'percentualRows',kind:'monthly',name:'sourceMonthly',targets:[{gid:PERCENTUAL_GID},{sheet:'Percentual Mensal de Scrap'}]},
      {key:'saldo1500',kind:'stock',name:'source1500',targets:[{sheet:'saldo 1500'},{sheet:'1500'}]}
    ];
    try{
      const results=await Promise.allSettled(jobs.map(async job=>{
        const rows=await loadValidatedSource(job.targets,job.kind);
        if(generation!==dataGeneration || sourceMode!=='google') return;
        sourceTimes[job.key]=new Date().toISOString();
        if(job.key==='saldo1500'){
          saldo1500Rows=rows; updateSaldo1500Panel(rows);
        }else{
          const next={...dashboardSource,[job.key]:rows,sourceName:'Google Sheets'};
          updateDashboard(next.scrapRows,next.saldoRows,next.sourceName,next.percentualRows);
          renderSyncMessage();
        }
      }));
      if(generation!==dataGeneration || sourceMode!=='google') return;
      const failed=jobs.filter((job,i)=>results[i].status==='rejected');
      failed.forEach(job=>console.warn(t(job.name),results[jobs.indexOf(job)].reason?.message));
      const updatedAt=new Date();
      if(failed.length){
        showSyncMessage(()=>t('syncPartial',{sources:failed.map(job=>{
          const previous=sourceTimes[job.key];
          const detail=previous ? t('syncPrevious',{date:localeFormats.timestamp.format(new Date(previous))}) : t('syncNoData');
          return t(job.name)+' ('+detail+')';
        }).join(' · ')}));
      }else showSyncMessage(()=>t('syncRefreshed',{time:localeFormats.time.format(updatedAt)}));
      overviewUnavailable=!dashboardSource.scrapRows.length && !dashboardSource.percentualRows.length;
      monthlyUnavailable=failed.some(job=>job.key==='percentualRows');
      renderSheetWarnings();
      if(failed.some(job=>job.key==='saldo1500')){
        const previous=sourceTimes.saldo1500;
        showSaldo1500Message(()=>t('stockUnavailable')+' '+(previous ? t('lastRead',{date:localeFormats.timestamp.format(new Date(previous))}) : t('checkSheetAccess')));
        if(!previous){
          saldo1500Empty='stockEmptyUnavailable';
          updateSaldo1500Panel(saldo1500Rows,false);
        }
      }
      if(results.some(result=>result.status==='fulfilled')) cacheDashboard();
    }catch(error){
      console.error('Erro ao atualizar o painel:',error);
      showSyncMessage(()=>t('syncRetained'));
    }finally{
      googleUpdateRunning=false;
      period?.setAttribute('aria-busy','false');
    }
  }

  function workbookRows(sheet){
    const matrix=XLSX.utils.sheet_to_json(sheet,{header:1,defval:null,raw:true});
    const score=row=>row.reduce((n,v)=>n+Number(/^(modelo|data scrap|codigo|qtd|valor total|material|utilizacao livre|val\.utiliz\.livre)$/.test(normalized(v))),0);
    const index=matrix.findIndex(row=>score(row)>=3);
    if(index<0) return [];
    const header=matrix[index].map((v,i)=>normalizeText(v)||'COL_'+(i+1));
    const data=matrix.slice(index+1).map(row=>Object.fromEntries(header.map((k,i)=>[k,row[i]??null])));
    return data.length ? data : [Object.fromEntries(header.map(key=>[key,null]))];
  }
  async function readWorkbook(file){
    if(typeof XLSX==='undefined'){alert(t('excelUnavailable'));return;}
    // Invalida respostas do Google que ainda estejam em trânsito.
    const generation=++dataGeneration;
    const previousMode=sourceMode;
    sourceMode='excel';
    showSyncMessage(()=>t('importing',{file:file.name}));
    try{
      const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true});
      if(generation!==dataGeneration) return;
      const find=pattern=>wb.SheetNames.find(name=>pattern.test(normalized(name)));
      const scrapName=find(/^controle scrap$/), saldoName=find(/^saldo 7000$/);
      const monthlyName=find(/percentual|scrap\s*mensal/), saldo1500Name=find(/^(saldo )?1500$/);
      if(!scrapName) throw new Error(t('excelScrapSheetMissing'));
      const scrap=validateSource(workbookRows(wb.Sheets[scrapName]),'scrap');
      const saldo=saldoName ? validateSource(workbookRows(wb.Sheets[saldoName]),'stock') : [];
      let monthly=[];
      if(monthlyName){
        const matrix=XLSX.utils.sheet_to_json(wb.Sheets[monthlyName],{header:1,defval:null,raw:true});
        const width=Math.max(0,...matrix.map(row=>row.length));
        const monthlyRows=matrix.map(row=>Object.fromEntries(Array.from({length:width},(_,i)=>['COL_'+(i+1),row[i]??null])));
        if(monthlyProductionRows(monthlyRows,new Date().getFullYear()).size) monthly=monthlyRows;
      }
      const stock1500=saldo1500Name ? validateSource(workbookRows(wb.Sheets[saldo1500Name]),'stock') : [];
      saldo1500Rows=stock1500;
      const now=new Date().toISOString();
      sourceTimes={scrapRows:now,...(saldoName?{saldoRows:now}:{}),...(monthly.length?{percentualRows:now}:{}),...(saldo1500Name?{saldo1500:now}:{})};
      overviewUnavailable=false;
      monthlyUnavailable=false;
      updateDashboard(scrap,saldo,file.name,monthly);
      updateSaldo1500Panel(stock1500);
      if(!saldo1500Name) showSaldo1500Message(()=>t('stockSheetMissing'));
      showSyncMessage(()=>t(monthly.length?'excelLoaded':'excelMissingMonthly',{file:file.name}));
      cacheDashboard();
    }catch(error){
      if(generation!==dataGeneration) return;
      sourceMode=previousMode;
      console.error('Erro de importação:',error);
      showSyncMessage(()=>t('excelFailed'));
      alert(t('excelAlert',{error:error.message}));
    }
  }


  const input=document.createElement('input');
  input.type='file'; input.accept='.xlsx,.xls,.xlsm'; input.style.display='none';
  input.addEventListener('change',()=>{ if(input.files && input.files[0]) readWorkbook(input.files[0]); input.value=''; });
  document.body.appendChild(input);

  const footer=document.getElementById('scrapFooter');
  if(footer){
    footer.style.cursor='pointer'; footer.setAttribute('role','button'); footer.tabIndex=0;
    footer.addEventListener('click',()=>input.click());
    footer.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
  }
  const periodControl=document.querySelector('.hero-period');
  if(periodControl){
    periodControl.style.cursor='pointer'; periodControl.setAttribute('role','button'); periodControl.tabIndex=0;
    const refresh=()=>{if(googleUpdateRunning)return;sourceMode='google';dataGeneration++;updateFromGoogleSheets();};
    periodControl.addEventListener('click',refresh);
    periodControl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();refresh();}});
  }

  document.addEventListener('dragover',e=>{ e.preventDefault(); });
  document.addEventListener('drop',e=>{
    e.preventDefault();
    const f=[...(e.dataTransfer?.files||[])].find(x=>/\.(xlsx|xls|xlsm)$/i.test(x.name));
    if(f) readWorkbook(f);
  });

  const filterMonth=document.getElementById('filterMonth');
  const filterModel=document.getElementById('filterModel');
  const filterPartNumber=document.getElementById('filterPartNumber');
  const filterReset=document.getElementById('filterReset');

  if(filterMonth) filterMonth.addEventListener('change',rerenderWithFilters);
  if(filterModel) filterModel.addEventListener('change',rerenderWithFilters);

  let partNumberTimer=null;
  if(filterPartNumber){
    filterPartNumber.addEventListener('input',()=>{
      clearTimeout(partNumberTimer);
      partNumberTimer=setTimeout(rerenderWithFilters,180);
    });
    filterPartNumber.addEventListener('change',rerenderWithFilters);
  }

  if(filterReset) filterReset.addEventListener('click',()=>{
    if(filterMonth) filterMonth.value='all';
    if(filterModel) filterModel.value='all';
    if(filterPartNumber) filterPartNumber.value='';
    rerenderWithFilters();
  });


  // ---------- ABA INTERNA: SCRAP 1500 ----------
  const btnMainView=document.getElementById('btnMainView');
  const btn1500View=document.getElementById('btn1500View');
  const btnTheme=document.getElementById('btnTheme');
  const languageSelect=document.getElementById('pageLanguage');
  const mainView=document.getElementById('mainView');
  const view1500=document.getElementById('view1500');

  function renderThemeButton(){
    if(!btnTheme) return;
    const dark=document.body.dataset.theme==='dark';
    const label=btnTheme.querySelector('.theme-label');
    const title=t(dark?'switchToLight':'switchToDark');
    if(label) label.textContent=t(dark?'lightTheme':'darkTheme');
    btnTheme.setAttribute('aria-pressed',String(dark));
    btnTheme.setAttribute('aria-label',title);
    btnTheme.title=title;
  }

  function setTheme(theme){
    document.body.dataset.theme=theme;
    try{ localStorage.setItem('scrapTheme',theme); }catch(_){}
    renderThemeButton();
    applyChartTheme();
  }

  let savedTheme='light';
  try{ savedTheme=localStorage.getItem('scrapTheme')||'light'; }catch(_){}
  setTheme(savedTheme==='dark'?'dark':'light');
  if(btnTheme) btnTheme.addEventListener('click',()=>setTheme(document.body.dataset.theme==='dark'?'light':'dark'));

  if(languageSelect) languageSelect.addEventListener('change',()=>{
    configureLocale(languageSelect.value);
    try{ localStorage.setItem(LANGUAGE_KEY,pageLocale); }catch(_){}
    applyPageTranslations();
    renderThemeButton();
    rerenderWithFilters();
    updateSaldo1500Panel(saldo1500Rows,false);
  });

  const views={
    main:[mainView,btnMainView],
    history:[document.getElementById('viewHistory'),document.getElementById('btnHistoryView')],
    '1500':[view1500,btn1500View]
  };
  function switchInternalView(name){
    Object.entries(views).forEach(([key,[view,btn]])=>{
      const active=key===name;
      view?.classList.toggle('active',active);
      btn?.classList.toggle('active',active);
      btn?.setAttribute('aria-current',active?'page':'false');
    });
    // O gráfico oculto precisa recalcular o tamanho ao aparecer.
    requestAnimationFrame(()=>['chartTrend','chartTrendValue'].forEach(id=>Chart.getChart(id)?.resize()));
    window.scrollTo({top:0, behavior:'smooth'});
  }

  Object.entries(views).forEach(([key,[,btn]])=>btn?.addEventListener('click',()=>switchInternalView(key)));

  function firstTextValue(obj, keys){
    for(const k of keys){
      if(Object.prototype.hasOwnProperty.call(obj,k)){
        const v=normalizeText(obj[k]);
        if(v) return v;
      }
    }
    return '';
  }

  function firstNumericValue(obj, keys){
    for(const k of keys){
      if(Object.prototype.hasOwnProperty.call(obj,k)){
        const raw=obj[k];
        if(raw!==null && raw!==undefined && raw!==''){
          return parseBRNumber(raw);
        }
      }
    }
    return 0;
  }

  function updateSaldo1500Panel(rows, updateStatus=true){
    const materialKeys=['Material','MATERIAL','Código','Codigo','CÓDIGO','Part Number','PART NUMBER'];
    const descKeys=['Texto breve material','Texto breve do material','Descrição','DESCRIÇÃO','Denominação','Descrição do material','DESCRIÇÃO DO MATERIAL'];
    const qtyKeys=['Utilização livre','Utilizacao livre','UTILIZAÇÃO LIVRE','UTILIZACAO LIVRE','Qtd. utilização livre','Qtd utilização livre','Qtd Livre','Quantidade'];
    const valueKeys=['Val.utiliz.livre','Val.utiliz.livre.','Valor utilização livre','Valor utilizacao livre','VAL.UTILIZ.LIVRE','Valor Livre','Valor'];

    const prepared=(rows||[]).map(r=>({
      material:firstTextValue(r,materialKeys),
      desc:firstTextValue(r,descKeys),
      qtd:firstNumericValue(r,qtyKeys),
      valor:firstNumericValue(r,valueKeys)
    })).filter(r=>r.material || r.qtd || r.valor);

    const valorTotal=sum(prepared,r=>r.valor);
    const qtdTotal=sum(prepared,r=>r.qtd);
    const codigos=new Set(prepared.map(r=>r.material).filter(Boolean)).size;

    const vEl=document.getElementById('saldo1500ValorTotal');
    const qEl=document.getElementById('saldo1500QtdTotal');
    const cEl=document.getElementById('saldo1500Codigos');
    const tbody=document.getElementById('saldo1500Tabela');

    if(vEl) vEl.textContent=fmtBRL(valorTotal);
    if(qEl) qEl.textContent=fmtInt(qtdTotal);
    if(cEl) cEl.textContent=fmtInt(codigos);

    const grouped=group(prepared,r=>r.material);
    const withoutMaterial=prepared.filter(r=>!r.material);
    if(withoutMaterial.length) grouped.set(null,withoutMaterial);
    const itens=[...grouped.entries()].map(([material,rr])=>({
      material,
      desc:rr.find(x=>x.desc)?.desc || '-',
      qtd:sum(rr,x=>x.qtd),
      valor:sum(rr,x=>x.valor)
    })).sort((a,b)=>b.valor-a.valor);

    if(updateStatus) saldo1500Empty='stockEmpty';
    if(tbody){
      tbody.innerHTML='';
      if(!itens.length){
        tbody.innerHTML='<tr><td colspan="4" style="text-align:center;color:var(--grey);">'+t(saldo1500Empty)+'</td></tr>';
      }else{
        itens.slice(0,20).forEach(it=>{
          const tr=document.createElement('tr');
          tr.innerHTML=
            '<td class="mono">'+escapeHTML(it.material ?? t('missingMaterial'))+'</td>'+
            '<td>'+escapeHTML(it.desc)+'</td>'+
            '<td class="num-cell">'+fmtInt(it.qtd)+'</td>'+
            '<td class="num-cell">'+fmtBRL(it.valor)+'</td>';
          tbody.appendChild(tr);
        });
      }
    }

    if(updateStatus) showSaldo1500Message(()=>t('stockRefreshed',{
      rows:fmtInt(prepared.length),codes:fmtInt(codigos),value:fmtBRL(valorTotal),qty:fmtInt(qtdTotal)
    }));
    else renderSaldo1500Message();
  }


  // Nunca substitui dados importados enquanto o usuário trabalha no Excel.
  // As atualizações são únicas, pulam abas ocultas e preservam a última leitura válida.
  updateDashboard([],[],'',[]);
  updateSaldo1500Panel([],false);
  restoreCache();
  if(sourceMode==='google') updateFromGoogleSheets();
  setInterval(()=>{if(sourceMode==='google' && !document.hidden) updateFromGoogleSheets();},GOOGLE_REFRESH_MS);


})();


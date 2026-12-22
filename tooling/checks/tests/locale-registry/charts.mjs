// Locale families of @salmonui/charts (see ../locale-coverage.test.mjs and
// ./navigation.mjs for the entry format). The chart families take their text
// through `text` (StockChart: `stockText`, the barcode components:
// `localeText`). Every family but `chart` keeps its English text inline, so
// their keys are listed; so are the `chart` keys whose English text depends
// on the count (`seriesSummary`), is the kind itself (trendlines) or is in
// the opt-in indicators entry. `@salmonui/charts/server` reads no provider.
export default {
  chart: {
    defaults: [{ module: 'packages/charts/dist/chart/model.js', export: 'DEFAULT_TEXT' }],
    keys: [
      'seriesSummary',
      'linear', 'exponential', 'logarithmic', 'polynomial', 'power', 'movingAverage',
      'sma', 'ema', 'tma', 'momentum', 'rsi', 'atr', 'accumulationDistribution', 'bollinger', 'macd', 'stochastic',
      'indicatorPeriod', 'indicatorBand', 'indicatorHistogram', 'indicatorSignal', 'indicatorK', 'indicatorD',
    ],
  },
  sparkline: { keys: ['summary', 'noData', 'up', 'down', 'flat'] },
  bulletChart: { keys: ['target', 'band', 'legend'] },
  stockChart: { keys: ['seriesType', 'indicators', 'trendlines', 'export', 'toolbar', 'reset', 'customRange', 'period', 'allPeriod', 'events', 'month1', 'month3', 'month6', 'yearToDate', 'year1', 'price', 'volume', 'print', 'candle', 'ohlc', 'hilo', 'line', 'area', 'column', 'sma', 'ema', 'tma', 'momentum', 'rsi', 'atr', 'accumulationDistribution', 'bollinger', 'macd', 'stochastic', 'indicatorPeriod', 'bollingerBand', 'bollingerMiddle', 'macdHistogram', 'macdSignal', 'stochasticK', 'stochasticD'] },
  rangeSelector: { keys: ['start', 'end', 'band', 'range', 'period'] },
  heatMap: { keys: ['heatMap', 'legend', 'column', 'row', 'value', 'noValue', 'summary', 'summaryEmpty', 'rows', 'columns', 'moreCells'] },
  treeMap: { keys: ['treeMap', 'path', 'all', 'legend', 'summary', 'summaryPath', 'summaryEmpty', 'node', 'pathColumn', 'label', 'value'] },
  sankeyChart: { keys: ['sankeyChart', 'legend', 'source', 'target', 'value', 'summary', 'summaryEmpty', 'nodes', 'links', 'columns', 'node', 'incoming', 'outgoing', 'link', 'moreRows'] },
  pieChart: { keys: ['pieChart', 'doughnutChart', 'others', 'legend', 'summary', 'seriesSummary', 'seriesCount', 'seriesName', 'series', 'summaryEmpty', 'noData', 'label', 'value', 'percent', 'noValue', 'moreRows'] },
  funnelChart: { keys: ['funnelChart', 'pyramidChart', 'legend', 'summary', 'summaryEmpty', 'noData', 'label', 'value', 'percent', 'noValue', 'moreRows'] },
  gauge: { keys: ['gauge', 'pointer', 'ranges', 'circularGauge', 'linearGauge', 'summary', 'pointerLabel', 'value', 'range', 'rangeStart', 'rangeEnd', 'table', 'item', 'moreRows'] },
  geoMap: { keys: ['map', 'movableMarker', 'zoom', 'zoomIn', 'zoomOut', 'resetZoom', 'legend', 'summary', 'summaryMarkers', 'markers', 'markerGroup', 'marker', 'table', 'name', 'value', 'moreRows'] },
  barcode: {
    keys: [
      'invalidBarcode', 'invalidQRCode',
      'emptyValue', 'asciiOnly', 'latin1Only', 'invalidCharacter', 'invalidCheckDigit', 'numericOnly', 'digitCount', 'capacity', 'unencodable', 'unknownType',
      'gs1Syntax', 'aiLength', 'aiNumeric', 'aiCheckDigit',
      'code32Digits', 'code11Characters', 'codabarCharacters', 'codeSet', 'upcEDigits', 'upcENumberSystem',
      'numericMode', 'alphanumericMode', 'versionRange', 'versionCapacity',
      'asciiNumeric', 'gs1Ascii', 'unknownSize', 'sizeCapacity',
      'numericCompaction', 'textCompaction', 'pdf417ErrorCorrection', 'pdf417Columns', 'pdf417Rows', 'codewordCount', 'rowHeightRatio', 'doesNotFit', 'gridCapacity',
      'gtin', 'limitedGtin', 'characterCount', 'compressedField', 'cannotEncode', 'dataCharacterCount', 'segmentsPerRow', 'dotCodeColumns', 'dotCapacity',
      'qrLoading', 'qrExpired', 'qrRefresh', 'qrScanned',
    ],
  },
};

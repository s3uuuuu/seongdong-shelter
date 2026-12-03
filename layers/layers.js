var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: '행정동',
                interactive: false,
                title: '<img src="styles/legend/_0.png" /> 행정동'
            });
var format_300m_1 = new ol.format.GeoJSON();
var features_300m_1 = format_300m_1.readFeatures(json_300m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_300m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_300m_1.addFeatures(features_300m_1);
var lyr_300m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_300m_1, 
                style: style_300m_1,
                popuplayertitle: '현재 쉼터 300m 범위',
                interactive: false,
                title: '<img src="styles/legend/300m_1.png" /> 현재 쉼터 300m 범위'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: '설치 후 새로 늘어나는 범위',
                interactive: false,
                title: '<img src="styles/legend/_2.png" /> 설치 후 새로 늘어나는 범위'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: '기존 스마트쉼터',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> 기존 스마트쉼터'
            });
var format_5_4 = new ol.format.GeoJSON();
var features_5_4 = format_5_4.readFeatures(json_5_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_5_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5_4.addFeatures(features_5_4);
var lyr_5_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5_4, 
                style: style_5_4,
                popuplayertitle: '교체·대체 설치 5곳',
                interactive: true,
                title: '<img src="styles/legend/5_4.png" /> 교체·대체 설치 5곳'
            });
var format_Top10_5 = new ol.format.GeoJSON();
var features_Top10_5 = format_Top10_5.readFeatures(json_Top10_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Top10_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Top10_5.addFeatures(features_Top10_5);
var lyr_Top10_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Top10_5, 
                style: style_Top10_5,
                popuplayertitle: '우선 설치 후보 Top10',
                interactive: true,
    title: '우선 설치 후보 Top10<br />\
    <img src="styles/legend/Top10_5_0.png" /> 협의형<br />\
    <img src="styles/legend/Top10_5_1.png" /> C<br />' });

lyr__0.setVisible(true);lyr_300m_1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr_5_4.setVisible(true);lyr_Top10_5.setVisible(true);
var layersList = [lyr__0,lyr_300m_1,lyr__2,lyr__3,lyr_5_4,lyr_Top10_5];
lyr__0.set('fieldAliases', {'fid': 'fid', '동': '동', '고령비율65%': '고령비율65%', '65+(추정)': '65+(추정)', });
lyr_300m_1.set('fieldAliases', {'fid': 'fid', '구분': '구분', });
lyr__2.set('fieldAliases', {'fid': 'fid', '구분': '구분', });
lyr__3.set('fieldAliases', {'fid': 'fid', '정류소명': '정류소명', 'ARS_ID': 'ARS_ID', '구분': '구분', });
lyr_5_4.set('fieldAliases', {'fid': 'fid', '정류소명': '정류소명', '분류': '설치 방식', '원래순위': 'Top10 순위', });
lyr_Top10_5.set('fieldAliases', {'fid': 'fid', '순위': '순위', '정류소명': '정류소명', '동': '동', '추가커버고령자': '새로 커버되는 고령자(명)', '최종분류': '판정', '라벨': '라벨', });
lyr__0.set('fieldImages', {'fid': 'TextEdit', '동': 'TextEdit', '고령비율65%': 'TextEdit', '65+(추정)': 'TextEdit', });
lyr_300m_1.set('fieldImages', {'fid': 'TextEdit', '구분': 'TextEdit', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', '구분': 'TextEdit', });
lyr__3.set('fieldImages', {'fid': 'TextEdit', '정류소명': 'TextEdit', 'ARS_ID': 'TextEdit', '구분': 'TextEdit', });
lyr_5_4.set('fieldImages', {'fid': 'TextEdit', '정류소명': 'TextEdit', '분류': 'TextEdit', '원래순위': 'TextEdit', });
lyr_Top10_5.set('fieldImages', {'fid': 'TextEdit', '순위': 'TextEdit', '정류소명': 'TextEdit', '동': 'TextEdit', '추가커버고령자': 'TextEdit', '최종분류': 'TextEdit', '라벨': 'TextEdit', });
lyr__0.set('fieldLabels', {'fid': 'hidden field', '동': 'inline label - always visible', '고령비율65%': 'inline label - always visible', '65+(추정)': 'inline label - always visible', });
lyr_300m_1.set('fieldLabels', {'fid': 'no label', '구분': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', '구분': 'no label', });
lyr__3.set('fieldLabels', {'fid': 'hidden field', '정류소명': 'inline label - always visible', 'ARS_ID': 'hidden field', '구분': 'hidden field', });
lyr_5_4.set('fieldLabels', {'fid': 'hidden field', '정류소명': 'inline label - always visible', '분류': 'inline label - always visible', '원래순위': 'inline label - always visible', });
lyr_Top10_5.set('fieldLabels', {'fid': 'hidden field', '순위': 'inline label - always visible', '정류소명': 'inline label - always visible', '동': 'inline label - always visible', '추가커버고령자': 'inline label - always visible', '최종분류': 'inline label - always visible', '라벨': 'hidden field', });
lyr_Top10_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_UNIDADESINDIGENAS_GOtis_poligonaisshp_1 = new ol.format.GeoJSON();
var features_UNIDADESINDIGENAS_GOtis_poligonaisshp_1 = format_UNIDADESINDIGENAS_GOtis_poligonaisshp_1.readFeatures(json_UNIDADESINDIGENAS_GOtis_poligonaisshp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UNIDADESINDIGENAS_GOtis_poligonaisshp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UNIDADESINDIGENAS_GOtis_poligonaisshp_1.addFeatures(features_UNIDADESINDIGENAS_GOtis_poligonaisshp_1);
var lyr_UNIDADESINDIGENAS_GOtis_poligonaisshp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UNIDADESINDIGENAS_GOtis_poligonaisshp_1, 
                style: style_UNIDADESINDIGENAS_GOtis_poligonaisshp_1,
                popuplayertitle: 'UNIDADESINDIGENAS_GO — tis_poligonaisshp',
                interactive: true,
                title: '<img src="styles/legend/UNIDADESINDIGENAS_GOtis_poligonaisshp_1.png" /> UNIDADESINDIGENAS_GO — tis_poligonaisshp'
            });
var format_UC_Federais_2 = new ol.format.GeoJSON();
var features_UC_Federais_2 = format_UC_Federais_2.readFeatures(json_UC_Federais_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UC_Federais_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UC_Federais_2.addFeatures(features_UC_Federais_2);
var lyr_UC_Federais_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UC_Federais_2, 
                style: style_UC_Federais_2,
                popuplayertitle: 'UC_Federais.',
                interactive: true,
                title: '<img src="styles/legend/UC_Federais_2.png" /> UC_Federais.'
            });
var format_Fogo_2022_3 = new ol.format.GeoJSON();
var features_Fogo_2022_3 = format_Fogo_2022_3.readFeatures(json_Fogo_2022_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo_2022_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo_2022_3.addFeatures(features_Fogo_2022_3);
var lyr_Fogo_2022_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo_2022_3, 
                style: style_Fogo_2022_3,
                popuplayertitle: 'Fogo_2022',
                interactive: true,
                title: '<img src="styles/legend/Fogo_2022_3.png" /> Fogo_2022'
            });
var format_Fogo_2023_4 = new ol.format.GeoJSON();
var features_Fogo_2023_4 = format_Fogo_2023_4.readFeatures(json_Fogo_2023_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo_2023_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo_2023_4.addFeatures(features_Fogo_2023_4);
var lyr_Fogo_2023_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo_2023_4, 
                style: style_Fogo_2023_4,
                popuplayertitle: 'Fogo_2023',
                interactive: true,
                title: '<img src="styles/legend/Fogo_2023_4.png" /> Fogo_2023'
            });
var format_Fogo_2024_5 = new ol.format.GeoJSON();
var features_Fogo_2024_5 = format_Fogo_2024_5.readFeatures(json_Fogo_2024_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo_2024_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo_2024_5.addFeatures(features_Fogo_2024_5);
var lyr_Fogo_2024_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo_2024_5, 
                style: style_Fogo_2024_5,
                popuplayertitle: 'Fogo_2024',
                interactive: true,
                title: '<img src="styles/legend/Fogo_2024_5.png" /> Fogo_2024'
            });
var format_GO_Municipios_2025_6 = new ol.format.GeoJSON();
var features_GO_Municipios_2025_6 = format_GO_Municipios_2025_6.readFeatures(json_GO_Municipios_2025_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GO_Municipios_2025_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GO_Municipios_2025_6.addFeatures(features_GO_Municipios_2025_6);
var lyr_GO_Municipios_2025_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GO_Municipios_2025_6, 
                style: style_GO_Municipios_2025_6,
                popuplayertitle: 'GO_Municipios_2025',
                interactive: true,
                title: '<img src="styles/legend/GO_Municipios_2025_6.png" /> GO_Municipios_2025'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_UNIDADESINDIGENAS_GOtis_poligonaisshp_1.setVisible(true);lyr_UC_Federais_2.setVisible(true);lyr_Fogo_2022_3.setVisible(true);lyr_Fogo_2023_4.setVisible(true);lyr_Fogo_2024_5.setVisible(true);lyr_GO_Municipios_2025_6.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_UNIDADESINDIGENAS_GOtis_poligonaisshp_1,lyr_UC_Federais_2,lyr_Fogo_2022_3,lyr_Fogo_2023_4,lyr_Fogo_2024_5,lyr_GO_Municipios_2025_6];
lyr_UNIDADESINDIGENAS_GOtis_poligonaisshp_1.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'terrai_cod': 'terrai_cod', 'terrai_nom': 'terrai_nom', 'etnia_nome': 'etnia_nome', 'municipio_': 'municipio_', 'uf_sigla': 'uf_sigla', 'superficie': 'superficie', 'fase_ti': 'fase_ti', 'modalidade': 'modalidade', 'reestudo_t': 'reestudo_t', 'cr': 'cr', 'faixa_fron': 'faixa_fron', 'undadm_cod': 'undadm_cod', 'undadm_nom': 'undadm_nom', 'undadm_sig': 'undadm_sig', 'dominio_un': 'dominio_un', 'data_atual': 'data_atual', 'epsg': 'epsg', });
lyr_UC_Federais_2.set('fieldAliases', {'id': 'id', 'nomeuc': 'nomeuc', 'cnuc': 'cnuc', 'criacaoano': 'criacaoano', 'areahaalb': 'areahaalb', 'perimm': 'perimm', 'criacaoato': 'criacaoato', 'esferaadm': 'esferaadm', 'grupouc': 'grupouc', 'biomas': 'biomas', 'gregional': 'gregional', 'fusoabrang': 'fusoabrang', 'demarcacao': 'demarcacao', 'escalauc': 'escalauc', 'cat_IUCN': 'cat_IUCN', 'uf': 'uf', 'categoria_': 'categoria_', 'sigla_cate': 'sigla_cate', });
lyr_Fogo_2022_3.set('fieldAliases', {'DN': 'DN', });
lyr_Fogo_2023_4.set('fieldAliases', {'DN': 'DN', });
lyr_Fogo_2024_5.set('fieldAliases', {'DN': 'DN', });
lyr_GO_Municipios_2025_6.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'AREA_KM2': 'AREA_KM2', });
lyr_UNIDADESINDIGENAS_GOtis_poligonaisshp_1.set('fieldImages', {'fid': 'TextEdit', 'gid': 'Range', 'terrai_cod': 'Range', 'terrai_nom': 'TextEdit', 'etnia_nome': 'TextEdit', 'municipio_': 'TextEdit', 'uf_sigla': 'TextEdit', 'superficie': 'TextEdit', 'fase_ti': 'TextEdit', 'modalidade': 'TextEdit', 'reestudo_t': 'TextEdit', 'cr': 'TextEdit', 'faixa_fron': 'TextEdit', 'undadm_cod': 'TextEdit', 'undadm_nom': 'TextEdit', 'undadm_sig': 'TextEdit', 'dominio_un': 'TextEdit', 'data_atual': 'TextEdit', 'epsg': 'Range', });
lyr_UC_Federais_2.set('fieldImages', {'id': 'TextEdit', 'nomeuc': 'TextEdit', 'cnuc': 'TextEdit', 'criacaoano': 'TextEdit', 'areahaalb': 'TextEdit', 'perimm': 'TextEdit', 'criacaoato': 'TextEdit', 'esferaadm': 'TextEdit', 'grupouc': 'TextEdit', 'biomas': 'TextEdit', 'gregional': 'TextEdit', 'fusoabrang': 'TextEdit', 'demarcacao': 'TextEdit', 'escalauc': 'TextEdit', 'cat_IUCN': 'TextEdit', 'uf': 'TextEdit', 'categoria_': 'TextEdit', 'sigla_cate': 'TextEdit', });
lyr_Fogo_2022_3.set('fieldImages', {'DN': 'Range', });
lyr_Fogo_2023_4.set('fieldImages', {'DN': 'Range', });
lyr_Fogo_2024_5.set('fieldImages', {'DN': 'Range', });
lyr_GO_Municipios_2025_6.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_UNIDADESINDIGENAS_GOtis_poligonaisshp_1.set('fieldLabels', {'fid': 'inline label - always visible', 'gid': 'inline label - always visible', 'terrai_cod': 'inline label - always visible', 'terrai_nom': 'inline label - always visible', 'etnia_nome': 'inline label - always visible', 'municipio_': 'inline label - always visible', 'uf_sigla': 'inline label - always visible', 'superficie': 'inline label - always visible', 'fase_ti': 'inline label - always visible', 'modalidade': 'inline label - always visible', 'reestudo_t': 'inline label - always visible', 'cr': 'inline label - always visible', 'faixa_fron': 'inline label - always visible', 'undadm_cod': 'inline label - always visible', 'undadm_nom': 'inline label - always visible', 'undadm_sig': 'inline label - always visible', 'dominio_un': 'inline label - always visible', 'data_atual': 'inline label - always visible', 'epsg': 'inline label - always visible', });
lyr_UC_Federais_2.set('fieldLabels', {'id': 'inline label - always visible', 'nomeuc': 'inline label - always visible', 'cnuc': 'inline label - always visible', 'criacaoano': 'inline label - always visible', 'areahaalb': 'inline label - always visible', 'perimm': 'inline label - always visible', 'criacaoato': 'inline label - always visible', 'esferaadm': 'inline label - always visible', 'grupouc': 'inline label - always visible', 'biomas': 'inline label - always visible', 'gregional': 'inline label - always visible', 'fusoabrang': 'inline label - always visible', 'demarcacao': 'inline label - always visible', 'escalauc': 'inline label - always visible', 'cat_IUCN': 'inline label - always visible', 'uf': 'inline label - always visible', 'categoria_': 'inline label - always visible', 'sigla_cate': 'inline label - always visible', });
lyr_Fogo_2022_3.set('fieldLabels', {'DN': 'no label', });
lyr_Fogo_2023_4.set('fieldLabels', {'DN': 'no label', });
lyr_Fogo_2024_5.set('fieldLabels', {'DN': 'no label', });
lyr_GO_Municipios_2025_6.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'SIGLA_UF': 'inline label - always visible', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'SIGLA_RG': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'AREA_KM2': 'inline label - always visible', });
lyr_GO_Municipios_2025_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
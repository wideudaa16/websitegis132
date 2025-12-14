var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Polygon_PwtBarat_2 = new ol.format.GeoJSON();
var features_Polygon_PwtBarat_2 = format_Polygon_PwtBarat_2.readFeatures(json_Polygon_PwtBarat_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polygon_PwtBarat_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polygon_PwtBarat_2.addFeatures(features_Polygon_PwtBarat_2);
var lyr_Polygon_PwtBarat_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polygon_PwtBarat_2, 
                style: style_Polygon_PwtBarat_2,
                popuplayertitle: 'Polygon_PwtBarat',
                interactive: true,
                title: '<img src="styles/legend/Polygon_PwtBarat_2.png" /> Polygon_PwtBarat'
            });
var format_Jalan_3 = new ol.format.GeoJSON();
var features_Jalan_3 = format_Jalan_3.readFeatures(json_Jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_3.addFeatures(features_Jalan_3);
var lyr_Jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_3, 
                style: style_Jalan_3,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_3.png" /> Jalan'
            });
var format_JalanRWRT_4 = new ol.format.GeoJSON();
var features_JalanRWRT_4 = format_JalanRWRT_4.readFeatures(json_JalanRWRT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRWRT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRWRT_4.addFeatures(features_JalanRWRT_4);
var lyr_JalanRWRT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRWRT_4, 
                style: style_JalanRWRT_4,
                popuplayertitle: 'Jalan RW - RT',
                interactive: true,
                title: '<img src="styles/legend/JalanRWRT_4.png" /> Jalan RW - RT'
            });
var format_JalanProvinsiKabupaten_5 = new ol.format.GeoJSON();
var features_JalanProvinsiKabupaten_5 = format_JalanProvinsiKabupaten_5.readFeatures(json_JalanProvinsiKabupaten_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanProvinsiKabupaten_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanProvinsiKabupaten_5.addFeatures(features_JalanProvinsiKabupaten_5);
var lyr_JalanProvinsiKabupaten_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanProvinsiKabupaten_5, 
                style: style_JalanProvinsiKabupaten_5,
                popuplayertitle: 'Jalan Provinsi - Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/JalanProvinsiKabupaten_5.png" /> Jalan Provinsi - Kabupaten'
            });
var format_JalanDesa_6 = new ol.format.GeoJSON();
var features_JalanDesa_6 = format_JalanDesa_6.readFeatures(json_JalanDesa_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesa_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesa_6.addFeatures(features_JalanDesa_6);
var lyr_JalanDesa_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesa_6, 
                style: style_JalanDesa_6,
                popuplayertitle: 'Jalan Desa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesa_6.png" /> Jalan Desa'
            });
var format_Rumah_2clipped_7 = new ol.format.GeoJSON();
var features_Rumah_2clipped_7 = format_Rumah_2clipped_7.readFeatures(json_Rumah_2clipped_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rumah_2clipped_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rumah_2clipped_7.addFeatures(features_Rumah_2clipped_7);
var lyr_Rumah_2clipped_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rumah_2clipped_7, 
                style: style_Rumah_2clipped_7,
                popuplayertitle: 'Rumah_2 — clipped',
                interactive: true,
                title: '<img src="styles/legend/Rumah_2clipped_7.png" /> Rumah_2 — clipped'
            });
var format_Polygon_Rejasari_8 = new ol.format.GeoJSON();
var features_Polygon_Rejasari_8 = format_Polygon_Rejasari_8.readFeatures(json_Polygon_Rejasari_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polygon_Rejasari_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polygon_Rejasari_8.addFeatures(features_Polygon_Rejasari_8);
var lyr_Polygon_Rejasari_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polygon_Rejasari_8, 
                style: style_Polygon_Rejasari_8,
                popuplayertitle: 'Polygon_Rejasari',
                interactive: true,
                title: '<img src="styles/legend/Polygon_Rejasari_8.png" /> Polygon_Rejasari'
            });
var format_Polygon_Pasirmuncang_9 = new ol.format.GeoJSON();
var features_Polygon_Pasirmuncang_9 = format_Polygon_Pasirmuncang_9.readFeatures(json_Polygon_Pasirmuncang_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polygon_Pasirmuncang_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polygon_Pasirmuncang_9.addFeatures(features_Polygon_Pasirmuncang_9);
var lyr_Polygon_Pasirmuncang_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polygon_Pasirmuncang_9, 
                style: style_Polygon_Pasirmuncang_9,
                popuplayertitle: 'Polygon_Pasirmuncang',
                interactive: true,
                title: '<img src="styles/legend/Polygon_Pasirmuncang_9.png" /> Polygon_Pasirmuncang'
            });
var format_Polygon_Bantarsoka_10 = new ol.format.GeoJSON();
var features_Polygon_Bantarsoka_10 = format_Polygon_Bantarsoka_10.readFeatures(json_Polygon_Bantarsoka_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polygon_Bantarsoka_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polygon_Bantarsoka_10.addFeatures(features_Polygon_Bantarsoka_10);
var lyr_Polygon_Bantarsoka_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polygon_Bantarsoka_10, 
                style: style_Polygon_Bantarsoka_10,
                popuplayertitle: 'Polygon_Bantarsoka',
                interactive: true,
                title: '<img src="styles/legend/Polygon_Bantarsoka_10.png" /> Polygon_Bantarsoka'
            });
var format_Polygon_Kober_11 = new ol.format.GeoJSON();
var features_Polygon_Kober_11 = format_Polygon_Kober_11.readFeatures(json_Polygon_Kober_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polygon_Kober_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polygon_Kober_11.addFeatures(features_Polygon_Kober_11);
var lyr_Polygon_Kober_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polygon_Kober_11, 
                style: style_Polygon_Kober_11,
                popuplayertitle: 'Polygon_Kober',
                interactive: true,
                title: '<img src="styles/legend/Polygon_Kober_11.png" /> Polygon_Kober'
            });
var format_WilayahDesaPasirKidul_12 = new ol.format.GeoJSON();
var features_WilayahDesaPasirKidul_12 = format_WilayahDesaPasirKidul_12.readFeatures(json_WilayahDesaPasirKidul_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahDesaPasirKidul_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahDesaPasirKidul_12.addFeatures(features_WilayahDesaPasirKidul_12);
var lyr_WilayahDesaPasirKidul_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahDesaPasirKidul_12, 
                style: style_WilayahDesaPasirKidul_12,
                popuplayertitle: 'Wilayah Desa Pasir Kidul',
                interactive: true,
                title: '<img src="styles/legend/WilayahDesaPasirKidul_12.png" /> Wilayah Desa Pasir Kidul'
            });
var format_KaranglewasLor_13 = new ol.format.GeoJSON();
var features_KaranglewasLor_13 = format_KaranglewasLor_13.readFeatures(json_KaranglewasLor_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KaranglewasLor_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KaranglewasLor_13.addFeatures(features_KaranglewasLor_13);
var lyr_KaranglewasLor_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KaranglewasLor_13, 
                style: style_KaranglewasLor_13,
                popuplayertitle: 'Karanglewas Lor',
                interactive: true,
                title: '<img src="styles/legend/KaranglewasLor_13.png" /> Karanglewas Lor'
            });
var format_Polygon_Kedungwuluh_14 = new ol.format.GeoJSON();
var features_Polygon_Kedungwuluh_14 = format_Polygon_Kedungwuluh_14.readFeatures(json_Polygon_Kedungwuluh_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polygon_Kedungwuluh_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polygon_Kedungwuluh_14.addFeatures(features_Polygon_Kedungwuluh_14);
var lyr_Polygon_Kedungwuluh_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polygon_Kedungwuluh_14, 
                style: style_Polygon_Kedungwuluh_14,
                popuplayertitle: 'Polygon_Kedungwuluh',
                interactive: true,
                title: '<img src="styles/legend/Polygon_Kedungwuluh_14.png" /> Polygon_Kedungwuluh'
            });
var format_FasilitasKesehatan_15 = new ol.format.GeoJSON();
var features_FasilitasKesehatan_15 = format_FasilitasKesehatan_15.readFeatures(json_FasilitasKesehatan_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FasilitasKesehatan_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FasilitasKesehatan_15.addFeatures(features_FasilitasKesehatan_15);
var lyr_FasilitasKesehatan_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FasilitasKesehatan_15, 
                style: style_FasilitasKesehatan_15,
                popuplayertitle: 'Fasilitas Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/FasilitasKesehatan_15.png" /> Fasilitas Kesehatan'
            });
var format_KantorPemerintahan_16 = new ol.format.GeoJSON();
var features_KantorPemerintahan_16 = format_KantorPemerintahan_16.readFeatures(json_KantorPemerintahan_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KantorPemerintahan_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KantorPemerintahan_16.addFeatures(features_KantorPemerintahan_16);
var lyr_KantorPemerintahan_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KantorPemerintahan_16, 
                style: style_KantorPemerintahan_16,
                popuplayertitle: 'Kantor Pemerintahan',
                interactive: true,
                title: '<img src="styles/legend/KantorPemerintahan_16.png" /> Kantor Pemerintahan'
            });
var format_RumahSaya_17 = new ol.format.GeoJSON();
var features_RumahSaya_17 = format_RumahSaya_17.readFeatures(json_RumahSaya_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RumahSaya_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RumahSaya_17.addFeatures(features_RumahSaya_17);
var lyr_RumahSaya_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RumahSaya_17, 
                style: style_RumahSaya_17,
                popuplayertitle: 'Rumah Saya',
                interactive: true,
                title: '<img src="styles/legend/RumahSaya_17.png" /> Rumah Saya'
            });
var format_RumahRT01_18 = new ol.format.GeoJSON();
var features_RumahRT01_18 = format_RumahRT01_18.readFeatures(json_RumahRT01_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RumahRT01_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RumahRT01_18.addFeatures(features_RumahRT01_18);
var lyr_RumahRT01_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RumahRT01_18, 
                style: style_RumahRT01_18,
                popuplayertitle: 'Rumah RT 01',
                interactive: true,
                title: '<img src="styles/legend/RumahRT01_18.png" /> Rumah RT 01'
            });
var format_RumahKetuaRW_19 = new ol.format.GeoJSON();
var features_RumahKetuaRW_19 = format_RumahKetuaRW_19.readFeatures(json_RumahKetuaRW_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RumahKetuaRW_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RumahKetuaRW_19.addFeatures(features_RumahKetuaRW_19);
var lyr_RumahKetuaRW_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RumahKetuaRW_19, 
                style: style_RumahKetuaRW_19,
                popuplayertitle: 'Rumah Ketua RW',
                interactive: true,
                title: '<img src="styles/legend/RumahKetuaRW_19.png" /> Rumah Ketua RW'
            });
var format_Point_20 = new ol.format.GeoJSON();
var features_Point_20 = format_Point_20.readFeatures(json_Point_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Point_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Point_20.addFeatures(features_Point_20);
var lyr_Point_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Point_20, 
                style: style_Point_20,
                popuplayertitle: 'Point',
                interactive: true,
                title: '<img src="styles/legend/Point_20.png" /> Point'
            });
var format_Makam_21 = new ol.format.GeoJSON();
var features_Makam_21 = format_Makam_21.readFeatures(json_Makam_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Makam_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Makam_21.addFeatures(features_Makam_21);
var lyr_Makam_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Makam_21, 
                style: style_Makam_21,
                popuplayertitle: 'Makam',
                interactive: true,
                title: '<img src="styles/legend/Makam_21.png" /> Makam'
            });
var format_Lapangan_22 = new ol.format.GeoJSON();
var features_Lapangan_22 = format_Lapangan_22.readFeatures(json_Lapangan_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lapangan_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lapangan_22.addFeatures(features_Lapangan_22);
var lyr_Lapangan_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lapangan_22, 
                style: style_Lapangan_22,
                popuplayertitle: 'Lapangan',
                interactive: true,
                title: '<img src="styles/legend/Lapangan_22.png" /> Lapangan'
            });
var group_Point = new ol.layer.Group({
                                layers: [lyr_FasilitasKesehatan_15,lyr_KantorPemerintahan_16,lyr_RumahSaya_17,lyr_RumahRT01_18,lyr_RumahKetuaRW_19,lyr_Point_20,lyr_Makam_21,lyr_Lapangan_22,],
                                fold: 'open',
                                title: 'Point'});
var group_Polygon = new ol.layer.Group({
                                layers: [lyr_Polygon_Rejasari_8,lyr_Polygon_Pasirmuncang_9,lyr_Polygon_Bantarsoka_10,lyr_Polygon_Kober_11,lyr_WilayahDesaPasirKidul_12,lyr_KaranglewasLor_13,lyr_Polygon_Kedungwuluh_14,],
                                fold: 'open',
                                title: 'Polygon'});
var group_Line = new ol.layer.Group({
                                layers: [lyr_Jalan_3,lyr_JalanRWRT_4,lyr_JalanProvinsiKabupaten_5,lyr_JalanDesa_6,],
                                fold: 'open',
                                title: 'Line'});

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_Polygon_PwtBarat_2.setVisible(true);lyr_Jalan_3.setVisible(true);lyr_JalanRWRT_4.setVisible(true);lyr_JalanProvinsiKabupaten_5.setVisible(true);lyr_JalanDesa_6.setVisible(true);lyr_Rumah_2clipped_7.setVisible(true);lyr_Polygon_Rejasari_8.setVisible(true);lyr_Polygon_Pasirmuncang_9.setVisible(true);lyr_Polygon_Bantarsoka_10.setVisible(true);lyr_Polygon_Kober_11.setVisible(true);lyr_WilayahDesaPasirKidul_12.setVisible(true);lyr_KaranglewasLor_13.setVisible(true);lyr_Polygon_Kedungwuluh_14.setVisible(true);lyr_FasilitasKesehatan_15.setVisible(true);lyr_KantorPemerintahan_16.setVisible(true);lyr_RumahSaya_17.setVisible(true);lyr_RumahRT01_18.setVisible(true);lyr_RumahKetuaRW_19.setVisible(true);lyr_Point_20.setVisible(true);lyr_Makam_21.setVisible(true);lyr_Lapangan_22.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleMaps_1,lyr_Polygon_PwtBarat_2,group_Line,lyr_Rumah_2clipped_7,group_Polygon,group_Point];
lyr_Polygon_PwtBarat_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDCPUM': 'KDCPUM', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Jalan_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_JalanRWRT_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas': 'Luas', });
lyr_JalanProvinsiKabupaten_5.set('fieldAliases', {'id': 'id', 'Nama Jalan': 'Nama Jalan', 'Luas': 'Luas', });
lyr_JalanDesa_6.set('fieldAliases', {'id': 'id', 'Nama Jalan': 'Nama Jalan', 'Luas': 'Luas', });
lyr_Rumah_2clipped_7.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', });
lyr_Polygon_Rejasari_8.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Polygon_Pasirmuncang_9.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Polygon_Bantarsoka_10.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDCPUM': 'KDCPUM', 'KDEPUM': 'KDEPUM', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Polygon_Kober_11.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_WilayahDesaPasirKidul_12.set('fieldAliases', {'id': 'id', 'Negara': 'Negara', 'Provinsi': 'Provinsi', 'Kabupaten': 'Kabupaten', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Kode Pos': 'Kode Pos', 'Luas': 'Luas', });
lyr_KaranglewasLor_13.set('fieldAliases', {'id': 'id', });
lyr_Polygon_Kedungwuluh_14.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_FasilitasKesehatan_15.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_KantorPemerintahan_16.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_RumahSaya_17.set('fieldAliases', {'id': 'id', 'Nama Desa': 'Nama Desa', 'RW': 'RW', 'RT': 'RT', });
lyr_RumahRT01_18.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'RW': 'RW', 'RT': 'RT', });
lyr_RumahKetuaRW_19.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'RW': 'RW', 'RT': 'RT', });
lyr_Point_20.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Kategori': 'Kategori', 'Alamat': 'Alamat', });
lyr_Makam_21.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Lapangan_22.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Polygon_PwtBarat_2.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'METADATA': '', 'SRS_ID': '', 'KDCPUM': '', 'KDPKAB': '', 'KDPPUM': '', 'TIPADM': '', 'WADMKC': '', 'WADMKK': '', 'WADMPR': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Jalan_3.set('fieldImages', {'id': '', 'Nama': '', });
lyr_JalanRWRT_4.set('fieldImages', {'id': '', 'Nama': '', 'Luas': '', });
lyr_JalanProvinsiKabupaten_5.set('fieldImages', {'id': '', 'Nama Jalan': '', 'Luas': '', });
lyr_JalanDesa_6.set('fieldImages', {'id': '', 'Nama Jalan': '', 'Luas': '', });
lyr_Rumah_2clipped_7.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'type': '', });
lyr_Polygon_Rejasari_8.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'luas': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Polygon_Pasirmuncang_9.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'luas': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Polygon_Bantarsoka_10.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'METADATA': '', 'SRS_ID': '', 'KDCPUM': '', 'KDEPUM': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', 'luas': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Polygon_Kober_11.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'luas': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_WilayahDesaPasirKidul_12.set('fieldImages', {'id': '', 'Negara': '', 'Provinsi': '', 'Kabupaten': '', 'Kecamatan': '', 'Desa': '', 'Kode Pos': '', 'Luas': '', });
lyr_KaranglewasLor_13.set('fieldImages', {'id': '', });
lyr_Polygon_Kedungwuluh_14.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'luas': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_FasilitasKesehatan_15.set('fieldImages', {'id': '', 'Nama': '', });
lyr_KantorPemerintahan_16.set('fieldImages', {'id': '', 'Nama': '', });
lyr_RumahSaya_17.set('fieldImages', {'id': '', 'Nama Desa': '', 'RW': '', 'RT': '', });
lyr_RumahRT01_18.set('fieldImages', {'id': '', 'Nama': '', 'RW': '', 'RT': '', });
lyr_RumahKetuaRW_19.set('fieldImages', {'id': '', 'Nama': '', 'RW': '', 'RT': '', });
lyr_Point_20.set('fieldImages', {'id': '', 'Nama': '', 'Kategori': '', 'Alamat': '', });
lyr_Makam_21.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Lapangan_22.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Polygon_PwtBarat_2.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDCPUM': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Jalan_3.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_JalanRWRT_4.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', 'Luas': 'no label', });
lyr_JalanProvinsiKabupaten_5.set('fieldLabels', {'id': 'no label', 'Nama Jalan': 'inline label - always visible', 'Luas': 'no label', });
lyr_JalanDesa_6.set('fieldLabels', {'id': 'no label', 'Nama Jalan': 'inline label - always visible', 'Luas': 'no label', });
lyr_Rumah_2clipped_7.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_Polygon_Rejasari_8.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Polygon_Pasirmuncang_9.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Polygon_Bantarsoka_10.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDCPUM': 'no label', 'KDEPUM': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Polygon_Kober_11.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_WilayahDesaPasirKidul_12.set('fieldLabels', {'id': 'no label', 'Negara': 'no label', 'Provinsi': 'no label', 'Kabupaten': 'no label', 'Kecamatan': 'no label', 'Desa': 'inline label - always visible', 'Kode Pos': 'no label', 'Luas': 'no label', });
lyr_KaranglewasLor_13.set('fieldLabels', {'id': 'no label', });
lyr_Polygon_Kedungwuluh_14.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_FasilitasKesehatan_15.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_KantorPemerintahan_16.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_RumahSaya_17.set('fieldLabels', {'id': 'no label', 'Nama Desa': 'inline label - always visible', 'RW': 'inline label - always visible', 'RT': 'inline label - always visible', });
lyr_RumahRT01_18.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', 'RW': 'inline label - always visible', 'RT': 'inline label - always visible', });
lyr_RumahKetuaRW_19.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', 'RW': 'inline label - always visible', 'RT': 'inline label - always visible', });
lyr_Point_20.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Kategori': 'no label', 'Alamat': 'no label', });
lyr_Makam_21.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_Lapangan_22.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_Lapangan_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
sap.ui.define(["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/ui/export/Spreadsheet", "sap/ui/export/library"], function (
	e, t, r, a) {
	"use strict";
	return e.extend("zchobani.pm.ZPM_526_MRO_RP.controller.MainPage", {
		onInit: function () {},
		onFilterChange: function (e) {},
		onAfterRendering: function () {
			var e = this.getView().byId("smartFilterBar");
			e._sMandatoryErrorMessage = "Please Enter Plant"
		},
		onListItemPress: function (e) {
			var t = this.getOwnerComponent().getRouter();
			var r = e.getSource().getBindingContextPath();
			var a = r.split("/").slice(-1).pop();
			var i = this.getOwnerComponent().getModel("selmodel");
			var o = this.getView().byId("mainTable").getModel().getProperty(r);
			i.setData({
				Mat: o.MATNR,
				Plant: o.WERKS,
				MatDesc: o.MAKTX
			});
			t.navTo("TargetObjPg", {
				selitem: a
			})
		},
		onUpdateFinishedEquip: function (e) {
			sap.ui.core.BusyIndicator.hide();
			var t = this.getView().byId("mainTable");
			var r = t.getBinding("items");
			var a = r.getLength();
			var i = this.getView().byId("tabtitle");
			i.setText("Items(" + a + ")")
		},
		getFilterTokens: function (e) {
			$.each(e, function (e, t) {
				var r = t.getText();
				if (r.indexOf("=") != -1) {
					r = t.getText().substring(1)
				}
				return r
			})
		},
		getFilterArray: function () {
			var e = [];
			var t = this.getView().byId("smartFilterBar");
			var r = t.getControlByKey("WERKS");
			var a = t.getControlByKey("MATNR");
			var i = t.getControlByKey("MATKL");
			var o = t.getControlByKey("MTART");
			var n = t.getControlByKey("LGORT");
			var l = t.getControlByKey("LGPBE");
			var s = t.getControlByKey("MFRPN");
			var u = t.getControlByKey("BISMT");
			var p = t.getControlByKey("MMSTA");
			var g = t.getControlByKey("ATWRT");
			var d = i.getTokens();
			var h = a.getTokens();
			var T = o.getTokens();
			var c = n.getTokens();
			var M = l.getTokens();
			var f = s.getTokens();
			var y = u.getTokens();
			var v = g.getTokens();
			$.each(d, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("MATKL", "EQ", a))
			});
			$.each(h, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("MATNR", "EQ", a))
			});
			$.each(T, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("MTART", "EQ", a))
			});
			$.each(c, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("LGORT", "EQ", a))
			});
			$.each(M, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("LGPBE", "EQ", a))
			});
			$.each(f, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("MFRPN", "EQ", a))
			});
			$.each(y, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("BISMT", "EQ", a))
			});
			$.each(v, function (t, r) {
				var a = r.getText();
				if (a.indexOf("=") != -1) {
					a = r.getText().substring(1)
				}
				e.push(new sap.ui.model.Filter("ATWRT", "EQ", a))
			});
			if (r.getValue()) {
				e.push(new sap.ui.model.Filter("WERKS", "EQ", r.getValue()))
			}
			if (i.getValue()) {
				e.push(new sap.ui.model.Filter("MATKL", "EQ", i.getValue()))
			}
			if (a.getValue()) {
				e.push(new sap.ui.model.Filter("MATNR", "EQ", a.getValue()))
			}
			if (o.getValue()) {
				e.push(new sap.ui.model.Filter("MTART", "EQ", o.getValue()))
			}
			if (n.getValue()) {
				e.push(new sap.ui.model.Filter("LGORT", "EQ", n.getValue()))
			}
			if (l.getValue()) {
				e.push(new sap.ui.model.Filter("LGPBE", "EQ", l.getValue()))
			}
			if (s.getValue()) {
				e.push(new sap.ui.model.Filter("MFRPN", "EQ", s.getValue()))
			}
			if (u.getValue()) {
				e.push(new sap.ui.model.Filter("BISMT", "EQ", u.getValue()))
			}
			if (p.getValue()) {
				e.push(new sap.ui.model.Filter("MMSTA", "EQ", p.getValue()))
			}
			if (g.getValue()) {
				e.push(new sap.ui.model.Filter("ATWRT", "EQ", p.getValue()))
			}
			return e
		},
		executeModel: function () {
			var e = this.getFilterArray();
			var t = this.getView();
			var r = t.byId("mainTable");
			this.oTemplate = t.byId("colsList");
			r.bindItems({
				path: "/MainPageSet",
				template: this.oTemplate,
				filters: e
			})
		},
		onFilter: function (e) {
			this.executeModel()
		},
		getExcelData: function () {
			var e = this.getView();
			var t = this.getFilterArray();
			var r = this.getOwnerComponent().getModel();
			var a = this;
			sap.ui.core.BusyIndicator.show();
			r.read("/DownloadSet", {
				method: "GET",
				filters: t,
				success: function (t) {
					sap.ui.core.BusyIndicator.hide();
					var r = new sap.ui.model.json.JSONModel;
					r.setData({
						excelSet: t.results
					});
					e.setModel(r, "ExcelModel");
					var i = r.oData.excelSet;
					a.onExport()
				},
				error: function (e) {
					sap.ui.core.BusyIndicator.hide();
					if (e.name) {
						sap.m.MessageBox.show(e.name, sap.m.MessageBox.Icon.ERROR)
					} else {
						var t = JSON.parse(e.responseText);
						sap.m.MessageBox.show(t.error.message.value, sap.m.MessageBox.Icon.ERROR)
					}
				}
			})
		},
		createColumnConfig: function () {
			return [{
				label: "Material",
				property: "MATNR",
				width: "10"
			}, {
				label: "Plant",
				property: "WERKS",
				width: "7"
			}, {
				label: "Material Desc",
				property: "MAKTX",
				width: "25"
			},
				/*BOC:  BIZAPP2024-732:LTIVGHODEKAR: 20/11/2024*/
				{
					label: 'Critical Spare Part',
					property: 'CRITICAL_PART',
					width: '25'
				},
				/*EOC:  BIZAPP2024-732:LTIVGHODEKAR: 20/11/2024*/
			{
				label: "Old Material",
				property: "BISMT"
			}, {
				label: "Manufacturer",
				property: "ATWRT"
			}, {
				label: "Material Status",
				property: "MMSTA"
			}, {
				label: "Material Group",
				property: "MATKL"
			}, {
				label: "MPN",
				property: "MFRPN",
				width: "8"
			}, {
				label: "UoM",
				property: "MEINS",
				width: "5"
			}, {
				label: "MRP Type",
				property: "DISMM"
			}, {
				label: "Reorder Point",
				property: "MINBE",
				width: "3"
			}, {
				label: "Max Stock Level",
				property: "MABST",
				width: "5"
			}, {
				label: "Storage Location",
				property: "LGORT",
				width: "10"
			}, {
				label: "Storage Bin",
				property: "LGPBE",
				width: "10"
			}, {
				label: "InfoRecordExists",
				property: "InfoRecordExists",
				width: "2"
			}, {
				label: "Info Record",
				property: "INFNR",
				width: "10"
			}, {
				label: "Supplier",
				property: "LIFNR",
				width: "10"
			}, {
				label: "Supplier Name",
				property: "NAME1",
				width: "10"
			}, {
				label: "Supplier Material#",
				property: "IDNLF",
				width: "10"
			}, {
				label: "Last Count Dt.",
				property: "DLINL_STRING",
				width: "10"
			}, {
				label: "CC Phy Inv.",
				property: "ABCIN",
				width: "10"
			}]
		},
		onExport: function () {
			var e, t, a, i;
			e = this.createColumnConfig();
			t = this.getView().getModel("ExcelModel").getProperty("/excelSet");
			a = {
				workbook: {
					columns: e
				},
				dataSource: t,
				fileName: "MRO Report.xlsx"
			};
			i = new r(a);
			i.build().then(function () {
				sap.m.MessageToast.show("Spreadsheet export has finished")
			}).finally(i.destroy)
		}
	})
});
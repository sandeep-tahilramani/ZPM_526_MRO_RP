/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"zchobani/pm/ZPM_526_MRO_RP/test/integration/AllJourneys"
	], function () {
		QUnit.start();
	});
});
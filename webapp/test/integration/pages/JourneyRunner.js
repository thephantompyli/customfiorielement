sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"samplecustompage/test/integration/pages/OrdersMain"
], function (JourneyRunner, OrdersMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('samplecustompage') + '/test/flp.html#app-preview',
        pages: {
			onTheOrdersMain: OrdersMain
        },
        async: true
    });

    return runner;
});


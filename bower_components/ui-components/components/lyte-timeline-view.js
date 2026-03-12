Lyte.Component.register("lyte-timeline-view", {
_template:"<template tag-name=\"lyte-timeline-view\"> <div class=\"lyteTimelineViewTable {{if(ltPropGroup,'lyteTimelineViewWithGrouping')}}\"> <template is=\"if\" value=\"{{expHandlers(ltPropGroup,'!')}}\"><template case=\"true\"> <div class=\"lyteTimelineViewContentElem {{lyteUiTimelineViewGetViewClass(ltPropView)}} {{lyteUiTimelineViewHasScroll(ltPropManipulatedEvent,ltPropMaxHeight)}}\" style=\"--lyte-timelineview-row-end: {{lyteUiTimelineViewRowCount(ltPropManipulatedEvent,ltPropMaxHeight)}}; --lyte-timelineview-column-size: {{expHandlers(ltPropDateWidth[ltPropView],'+','px')}}; --lyte-timelineview-column-gridline-temp: {{expHandlers(expHandlers(ltPropDateWidth[ltPropView],'+',1),'+','px')}};\"> <div class=\"lyteTimelineViewHeaderRowWrap\"> <div class=\"lyteTimelineViewHeaderRow\"> <template items=\"{{headerArray}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewPrimaryHeaderElem lyteTimelineViewHeaderMonthElem\" style=\"--lyte-timelineview-col-number: {{item.startColumn}}; grid-column-end: span {{item.endColumn}}; \" onmouseenter=\"{{action('onDateHover',event,this,item)}}\" onmouseleave=\"{{action('onDateMouseOut')}}\"> <span class=\"lyteTimelineViewPeriodLabel\"> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','week')}}\"><template case=\"true\"> {{item.week}} </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> <span class=\"lyteTimelineViewHeaderPrimaryLabel\">{{item.quarter}}</span> <span class=\"lyteTimelineViewYearLabel\">{{item.year}}</span> </template><template case=\"false\"> <span class=\"lyteTimelineViewHeaderPrimaryLabel lyteTimelineViewMonthLabel\">{{lyteUiTimelineViewGetMonth(item.month,months)}}</span> <span class=\"lyteTimelineViewYearLabel\">{{item.year}}</span> </template></template></template></template> </span> </div></template> </div> <div class=\"lyteTimelineViewHeaderRow\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewSecondaryHeaderElem lyteTimelineViewHeaderElem {{lyteUiTimelineViewFindWeekend(item,ltPropView)}} {{lyteUiTimelineViewFindEndOf(item,ltPropView,this)}}\" style=\"--lyte-timelineview-col-number: {{expHandlers(index,'+',1)}}; --lyte-timelineview-lineCount:{{lyteUiTimelineViewLineCount(item)}};\" data-date=\"{{lyteUiSchedulerGetDate(item)}}\" id=\"{{lyteUiSchedulerGetDate(item)}}\" onmouseenter=\"{{action('onDateHover',event,this)}}\" onmouseleave=\"{{action('onDateMouseOut')}}\"> <div> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> {{lyteUiTimelineViewGetMonth(item,months)}} </template><template case=\"false\"> {{lyteUiTimelineViewGetDay(item,ltPropView)}} </template></template> </div> </div></template> </div> </div> <template is=\"if\" value=\"{{ltPropManipulatedEvent.length}}\"><template case=\"true\"> <div class=\"lyteTimelineViewEventsContainer\"> <template object=\"{{populateObject}}\" value=\"item\" key=\"index\" is=\"forIn\"><div class=\"lyteTimelineViewEventDiv {{lyteUiTimelineViewCss(item,this,timeline,ltPropView)}} {{if(expHandlers(item.end,'!'),'lyteTimeLineViewNoEnd','')}}\" id=\"{{item.id}}\" onmouseover=\"{{action('onEventHover',event,item,this)}}\" onmouseleave=\"{{action('onEventOut',event,item,this)}}\"> <div class=\"lyteTimelineViewEvent {{lyteUiTimelineViewAddClass(item.class,this)}}\" style=\" {{lyteUiTimelineViewColorCode(item.color_code,this)}}\"> <template is=\"if\" value=\"{{expHandlers(item.leftResize,'&amp;&amp;',item.end)}}\"><template case=\"true\"><div class=\"lyteTimelineViewLeft\" onmousedown=\"{{action('onmousedownEvent',event,'left',this,item)}}\"></div></template></template> <lyte-yield yield-name=\"timeline-event\" timeline-event=\"{{item}}\"> </lyte-yield> <template is=\"if\" value=\"{{expHandlers(item.end,'!')}}\"><template case=\"true\"><div class=\"lyteTimeLineViewNoEndElem\"></div></template></template> <template is=\"if\" value=\"{{item.dueDate}}\"><template case=\"true\"><div class=\"lyteTimelineViewDue\"> </div></template></template> <template is=\"if\" value=\"{{expHandlers(item.rightResize,'&amp;&amp;',item.end)}}\"><template case=\"true\"><div class=\"lyteTimelineViewRight\" onmousedown=\"{{action('onmousedownEvent',event,'right',this,item)}}\"></div></template></template> </div> </div></template> </div> <div class=\"lyteTimelineViewOverlayDiv\"> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','day')}}\"><template case=\"true\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><template is=\"if\" value=\"{{lyteUiTimelineGridOverlay(item,ltPropView)}} \"><template case=\"true\"><div style=\"--lyte-timelineview-col-number : {{expHandlers(index,'+',1)}};\" class=\"lyteTimelineViewOverlay \"></div></template></template></template> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','month')}}\"><template case=\"true\"> <template items=\"{{headerArray}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewOverlay {{if(lyteUiTimelineGridOverlay(item,ltPropView,index),'lyteTimelineViewEvenSection','lyteTimelineViewOddSection')}}\" style=\"--lyte-timelineview-col-number : {{item.startColumn}}; grid-column-end: span {{item.endColumn}};\"></div></template> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><lyte-timeline-view-overlay class=\"lyteTimelineViewOverlay {{lyteUiTimelineViewMonthClass(item)}} \" style=\"--lyte-timelineview-col-number : {{expHandlers(index,'+',1)}}; --lyte-timelineview-lineCount:{{lyteUiTimelineViewLineCount(item,true,this)}}; --lyte-timelineview-lineCountMinus:{{expHandlers(expHandlers(lyteUiTimelineViewLineCount(item),'-',1),'+','px')}}\"></lyte-timeline-view-overlay></template> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','week')}}\"><template case=\"true\"> <template items=\"{{headerArray}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewOverlay {{if(lyteUiTimelineGridOverlay(item,ltPropView),'lyteTimelineViewEvenSection','lyteTimelineViewOddSection')}}\" style=\"--lyte-timelineview-col-number : {{item.startColumn}}; grid-column-end: span {{item.endColumn}}; \"></div></template> </template></template></template></template></template></template></template></template> </div> <template is=\"if\" value=\"{{expHandlers(ltPropView,'===','day')}}\"><template case=\"true\"> <div class=\"lyteTimelineViewBg\" style=\"--lyte-timelineview-col-number: {{timeline.length}}\"></div> </template></template> <div class=\"lyteTimelineViewArrowContainer\" style=\"--lyte-timelineview-col-number: {{timeline.length}}\"> <template object=\"{{populateObject}}\" value=\"item\" key=\"index\" is=\"forIn\"><div class=\"lyteTimelineViewArrow lyteTimelineViewEventArrow\" style=\"grid-row: {{item.index}}\" data-id=\"{{item.id}}\"> <div class=\"lyteTimelineViewArrowBox lyteTimelineViewLeftArrow lyteTimelineViewHideArrow\" lt-prop-title=\"\" onclick=\"{{action('onarrowclick',event,item,'left')}}\" onmouseover=\"{{action('onArrowhover',event,item,this)}}\"></div> <div class=\"lyteTimelineViewArrowBox lyteTimelineViewRightArrow lyteTimelineViewHideArrow\" lt-prop-title=\"\" onclick=\"{{action('onarrowclick',event,item,'right')}}\" onmouseover=\"{{action('onArrowhover',event,item,this)}}\"></div> <div class=\"lyteTimelineViewArrowSeparator\"></div> <div class=\"lyteTimelineViewArrowText lyteTimelineViewArrowTextHide\" onclick=\"{{action('onTextclick',event,item)}}\">{{item[ltPropArrowKey]}}</div> </div></template> <div class=\"lyteTimelineViewHideLoadmore lyteTimelineViewLoading\"> <template is=\"if\" value=\"{{expHandlers(ltPropLoaderYield,'!')}}\"><template case=\"true\"> <lyte-loader lt-prop-in-line=\"true\" lt-prop-close-icon=\"false\" lt-prop-progress-bar=\"{&quot;mode&quot;: &quot;indefinite&quot; , &quot;show&quot;:false}\" lt-prop-on-timeout=\"{&quot;errorMsg&quot;:&quot; &quot;}\"> </lyte-loader> </template><template case=\"false\"> <lyte-yield yield-name=\"timeline-loader\"> </lyte-yield> </template></template> </div> </div> </template><template case=\"false\"> <div class=\"lyteTimelineViewNoResultDiv\" style=\"grid-column-start: 1; grid-column-end: {{timeline.length}};\"> <div class=\"lyteTimelineViewNoResultLabel\">{{ltPropNoRecordFound}}</div> </div> </template></template> <div class=\"lyteTimelineViewToday\"> <div class=\"lyteTimelineViewTodayText\">Today</div> <div class=\"lyteTimelineViewTodayLineDiv\"> <div class=\"lyteTimelineViewTodayLine\"> </div> </div> </div> </div> <div class=\"lyteTimelineViewHoverCardDiv lyteTimelineViewHoverCardHide\"> <div class=\"lyteTimelineViewHoverCard\"> <lyte-yield yield-name=\"hover-card\" timeline-event=\"{{item}}\" hover-data=\"{{ltPropHoverCardData}}\"> </lyte-yield> </div> </div> </template><template case=\"false\"> <div class=\"lyteTimelineViewContentElem {{lyteUiTimelineViewGetViewClass(ltPropView)}} \" style=\"--lyte-timelineview-column-size: {{expHandlers(ltPropDateWidth[ltPropView],'+','px')}}; --lyte-timelineview-column-gridline-temp: {{expHandlers(expHandlers(ltPropDateWidth[ltPropView],'+',1),'+','px')}} ; --lyte-timelineview-groupby-panel-width:{{ltPropGroupbyPanelWidth}};\"> <div class=\"lyteTimelineViewHeaderRowWrap\"> <div class=\"lyteTimelineViewGroupbyElementHeaderWrap\" style=\"--lyte-timelineview-col-number: {{expHandlers(timeline.length,'+',1)}};\"> <div class=\"lyteTimelineViewGroupbyElementHeader\"> <div>Grouped By</div> <lyte-yield yield-name=\"timeline-groupBy\"> </lyte-yield> </div> <div class=\"lyteTimeLineViewGroupbyDummyPanel\"> </div> </div> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> <div class=\"lyteTimelineViewHeaderRow \"> <template items=\"{{subheader}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineYearHeaderElem quarterHeader\" style=\"--lyte-timelineview-col-number: {{item.startColumn}}; grid-column-end: span {{item.endColumn}};\"> <span> {{item.year}} </span> </div></template> </div> </template></template> <div class=\"lyteTimelineViewHeaderRow\"> <template items=\"{{headerArray}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewPrimaryHeaderElem lyteTimelineViewHeaderMonthElem\" style=\"--lyte-timelineview-col-number: {{item.startColumn}}; grid-column-end: span {{item.endColumn}}; \" onmouseenter=\"{{action('onDateHover',event,this,item)}}\" onmouseleave=\"{{action('onDateMouseOut')}}\"> <span class=\"lyteTimelineViewPeriodLabel\"> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','week')}}\"><template case=\"true\"> {{item.week}} </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> <span class=\"lyteTimelineViewHeaderPrimaryLabel\">{{item.quarter}}</span> <span class=\"lyteTimelineViewYearLabel\">{{item.year}}</span> </template><template case=\"false\"> <span class=\"lyteTimelineViewHeaderPrimaryLabel lyteTimelineViewMonthLabel\">{{lyteUiTimelineViewGetMonth(item.month,months)}}</span> <span class=\"lyteTimelineViewYearLabel\">{{item.year}}</span> </template></template></template></template> </span> </div></template> </div> <div class=\"lyteTimelineViewHeaderRow\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewSecondaryHeaderElem lyteTimelineViewHeaderElem {{lyteUiTimelineViewFindWeekend(item,ltPropView)}} {{lyteUiTimelineViewFindEndOf(item,ltPropView,this)}}\" style=\"--lyte-timelineview-col-number: {{expHandlers(index,'+',1)}};--lyte-timelineview-lineCount:{{lyteUiTimelineViewLineCount(item)}};\" data-position=\"{{expHandlers(index,'+',5)}}\" data-date=\"{{lyteUiSchedulerGetDate(item)}}\" id=\"{{lyteUiSchedulerGetDate(item)}}\" onmouseenter=\"{{action('onDateHover',event,this,item)}}\" onmouseleave=\"{{action('onDateMouseOut')}}\"> <span> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> {{lyteUiTimelineViewGetMonth(item,months)}} </template><template case=\"false\"> {{lyteUiTimelineViewGetDay(item,ltPropView)}} </template></template> </span> </div></template> </div> </div> <div class=\"lyteTimelineViewGroupbyContainer\" style=\"--lyte-timelineview-col-number: {{expHandlers(timeline.length,'+',1)}}\"> <template is=\"if\" value=\"{{groupByData.length}}\"><template case=\"true\"> <template items=\"{{groupByData}}\" item=\"groupByDataArray\" index=\"index\" is=\"for\"> <lyte-timeline-view-accordion class=\"lyteTimelineViewGroupbyAccordion {{lyteUiTimelineViewAccordionClosed(groupByDataArray,this)}} {{if(groupByDataArray.loadmore,'lyteTimelineViewHasMoreEvent',)}} {{if(lyteUiIfEquals(index,expHandlers(groupByData.length,'-',1)),'lyteTimelineViewLastAccordion','')}}\" style=\"--lyte-timelineview-row-end: {{expHandlers(groupByDataArray.rowCount,'+',1)}}\" group=\"{{groupByDataArray.systemValue}}\"> <div class=\"lyteTimelineViewGroupbyElement\" onclick=\"{{action('toggleAccordion',event,this,groupByDataArray)}}\"> <div class=\"lyteTimelineViewGroupbyElementLabelWrap\"> <lyte-text class=\"lyteTimelineViewGroupbyElementLabel\" lt-prop-value=\"{{groupByDataArray.userValue}}\"></lyte-text> <lyte-badge class=\"lyteTimelineViewGroupbyCount\" lt-prop-data=\"{{groupByDataArray.eventCount}}\" lt-prop-max-length=\"5\"></lyte-badge> <span class=\"lyteTimelineViewGroupbyAccordionArrow\"></span> </div> <div class=\"lyteTimelineViewGroupbyElementFillBg\"></div> </div> <div class=\"lyteTimelineViewGroupbyAccordionBody {{if(groupByDataArray.norecordfound,'lyteTimelineViewNoRecordFound')}}\" style=\"--lyte-timelineview-row-end:{{groupByDataArray.rowCount}}\"> <template is=\"if\" value=\"{{groupByDataArray.children.length}}\"><template case=\"true\"> <div class=\"lyteTimelineViewGroupbySubgroup \"> </div> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewOverlay\" style=\"--lyte-timelineview-col-number : {{expHandlers(index,'+',1)}}; --lyte-timelineview-lineCount:{{lyteUiTimelineViewLineCount(item)}};\"></div></template> </template></template> <div class=\"lyteTimelineViewEventsContainer\"> <template items=\"{{groupByDataArray.children}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewEventDiv {{if(expHandlers(item.end,'!'),'lyteTimeLineViewNoEnd','')}} \" id=\"{{item.id}}\" style=\"--lyte-timelineview-row-number: {{expHandlers(index,'+',1)}};\" onmouseover=\"{{action('onEventHover',event,item,this)}}\" onmouseleave=\"{{action('onEventOut',event,item,this)}}\"> <div class=\"lyteTimelineViewEvent LyteTimelineViewGroupBy {{item.class}}\" style=\" {{lyteUiTimelineViewColorCode(item.color_code,this)}}\"> <template is=\"if\" value=\"{{expHandlers(item.leftResize,'&amp;&amp;',item.end)}}\"><template case=\"true\"><div class=\"lyteTimelineViewLeft\" onmousedown=\"{{action('onmousedownEvent',event,'left',this,item,groupByDataArray)}}\"></div></template></template> <lyte-yield yield-name=\"timeline-event\" timeline-event=\"{{item}}\"> </lyte-yield> <template is=\"if\" value=\"{{expHandlers(item.end,'!')}}\"><template case=\"true\"><div class=\"lyteTimeLineViewNoEndElem\"></div></template></template> <template is=\"if\" value=\"{{item.dueDate}}\"><template case=\"true\"><div class=\"lyteTimelineViewDue\"> </div></template></template> <template is=\"if\" value=\"{{expHandlers(item.rightResize,'&amp;&amp;',item.end)}}\"><template case=\"true\"><div class=\"lyteTimelineViewRight\" onmousedown=\"{{action('onmousedownEvent',event,'right',this,item,groupByDataArray)}}\"></div></template></template> </div> </div></template> <template is=\"if\" value=\"{{groupByDataArray.loadmore}}\"><template case=\"true\"><div class=\"lyteTimelineViewLoadMore\" style=\"grid-column-start: 1; grid-column-end:{{expHandlers(timeline.length,'+',1)}}\" onclick=\"{{action('loadmore',event,groupByDataArray,this)}}\"> <div class=\"lyteTimelineViewLoadMoreLabel\"> View More</div> </div></template></template> <div class=\"lyteTimelineViewHideLoadmore lyteTimelineViewLoading\"> <template is=\"if\" value=\"{{expHandlers(ltPropLoaderYield,'!')}}\"><template case=\"true\"> <lyte-loader lt-prop-in-line=\"true\" lt-prop-close-icon=\"false\" lt-prop-progress-bar=\"{&quot;mode&quot;: &quot;indefinite&quot; , &quot;show&quot;:false}\" lt-prop-on-timeout=\"{&quot;errorMsg&quot;:&quot; &quot;}\"> </lyte-loader> </template><template case=\"false\"> <lyte-yield yield-name=\"timeline-loader\"> </lyte-yield> </template></template> </div> <div class=\"lyteTimelineViewArrowContainer\"> <template items=\"{{groupByDataArray.children}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewArrow lyteTimelineViewEventArrow\" style=\"grid-row: {{item.index}}\" data-id=\"{{item.id}}\"> <div class=\"lyteTimelineViewArrowBox lyteTimelineViewLeftArrow lyteTimelineViewHideArrow\" lt-prop-title=\"\" onclick=\"{{action('onarrowclick',event,item,'left',groupByDataArray.systemValue)}}\" onmouseover=\"{{action('onArrowhover',event,item,this)}}\"></div> <div class=\"lyteTimelineViewArrowBox lyteTimelineViewRightArrow lyteTimelineViewHideArrow\" lt-prop-title=\"\" onclick=\"{{action('onarrowclick',event,item,'right',groupByDataArray.systemValue)}}\" onmouseover=\"{{action('onArrowhover',event,item,this)}}\"></div> <div class=\"lyteTimelineViewArrowSeparator\"></div> <div class=\"lyteTimelineViewArrowText lyteTimelineViewArrowTextHide\">{{item[ltPropArrowKey]}}</div> </div></template> </div> </div> </template><template case=\"false\"><template is=\"if\" value=\"{{groupByDataArray.norecordfound}}\"><template case=\"true\"> <div class=\"lyteTimelineViewGroupbySubgroup {{if(lyteUiIfEquals(index,expHandlers(groupByData.length,'-',1)),'lyteTimelineViewLastAccordion','')}}\"> </div> <div class=\"lyteTimelineViewNoResultDiv\" style=\"grid-column-start: 1; grid-column-end: {{timeline.length}};\"> <div class=\"lyteTimelineViewNoResultLabel\">{{ltPropNoRecordFound}}</div> </div> </template></template></template></template> </div> </lyte-timeline-view-accordion> </template> </template><template case=\"false\"> <div class=\"lyteTimelineViewNoResultDiv\" style=\"grid-column-start: 1; grid-column-end: {{timeline.length}}; --lyte-timelineview-row-end: {{lyteUiTimelineViewRowCount(ltPropManipulatedEvent,ltPropMaxHeight)}};\"> <div class=\"lyteTimelineViewNoResultLabel\">{{ltPropNoRecordFound}}</div> </div> </template></template> </div> <div class=\"lyteTimelineViewOverlayDiv\"> <template is=\"if\" value=\"{{expHandlers(ltPropView,'==','day')}}\"><template case=\"true\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><template is=\"if\" value=\"{{lyteUiTimelineGridOverlay(item,ltPropView)}} \"><template case=\"true\"><div style=\"--lyte-timelineview-col-number : {{expHandlers(index,'+',1)}};\" class=\"lyteTimelineViewOverlay \"></div></template></template></template> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','month')}}\"><template case=\"true\"> <template items=\"{{headerArray}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewOverlay {{if(lyteUiTimelineGridOverlay(item,ltPropView,index),'lyteTimelineViewEvenSection','lyteTimelineViewOddSection')}}\" style=\"--lyte-timelineview-col-number : {{item.startColumn}}; grid-column-end: span {{item.endColumn}};\"></div></template> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','quarter')}}\"><template case=\"true\"> <template items=\"{{timeline}}\" item=\"item\" index=\"index\" is=\"for\"><lyte-timeline-view-overlay class=\"lyteTimelineViewOverlay {{lyteUiTimelineViewMonthClass(item)}} \" style=\"--lyte-timelineview-col-number : {{expHandlers(index,'+',1)}}; --lyte-timelineview-lineCount:{{lyteUiTimelineViewLineCount(item,true,this)}}; --lyte-timelineview-lineCountMinus:{{expHandlers(expHandlers(lyteUiTimelineViewLineCount(item),'-',1),'+','px')}}\"></lyte-timeline-view-overlay></template> </template><template case=\"false\"><template is=\"if\" value=\"{{expHandlers(ltPropView,'==','week')}}\"><template case=\"true\"> <template items=\"{{headerArray}}\" item=\"item\" index=\"index\" is=\"for\"><div class=\"lyteTimelineViewOverlay {{if(lyteUiTimelineGridOverlay(item,ltPropView),'lyteTimelineViewEvenSection','lyteTimelineViewOddSection')}}\" style=\"--lyte-timelineview-col-number : {{item.startColumn}}; grid-column-end: span {{item.endColumn}}; \"></div></template> </template></template></template></template></template></template></template></template> </div> <template is=\"if\" value=\"{{expHandlers(ltPropView,'===','day')}}\"><template case=\"true\"> <div class=\"lyteTimelineViewBg {{if(lyteUiIfEquals(index,expHandlers(groupByData.length,'-',1)),'lyteTimelineViewLastAccordion','')}}\" style=\" --lyte-timelineview-col-number: {{expHandlers(timeline.length,'+',1)}};\"></div> </template></template> <div class=\"lyteTimelineViewToday\"> <div class=\"lyteTimelineViewTodayText\">Today</div> <div class=\"lyteTimelineViewTodayLineDiv\"> <div class=\"lyteTimelineViewTodayLine\"> </div> </div> </div> </div> <div class=\"lyteTimelineViewHoverCardDiv lyteTimelineViewHoverCardHide\"> <div class=\"lyteTimelineViewHoverCard\"> <lyte-yield yield-name=\"hover-card\" timeline-event=\"{{item}}\" hover-data=\"{{ltPropHoverCardData}}\"> </lyte-yield> </div> </div> </template></template> </div> </template>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"attr","position":[1,1]},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-row-end: '",{"type":"helper","value":{"name":"lyteUiTimelineViewRowCount","args":["ltPropManipulatedEvent","ltPropMaxHeight"]}},"'; --lyte-timelineview-column-size: '",{"type":"helper","value":{"name":"expHandlers","args":["ltPropDateWidth[ltPropView]","'+'","'px'"]}},"'; --lyte-timelineview-column-gridline-temp: '",{"type":"helper","value":{"name":"expHandlers","args":[{"type":"helper","value":{"name":"expHandlers","args":["ltPropDateWidth[ltPropView]","'+'",1]}},"'+'","'px'"]}},"';'"]}}}},{"type":"attr","position":[1,1,1,1]},{"type":"for","position":[1,1,1,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '","item.startColumn","'; grid-column-end: span '","item.endColumn","'; '"]}}}},{"type":"attr","position":[0,1,1]},{"type":"if","position":[0,1,1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0]},{"type":"text","position":[3,0]}]},"false":{"dynamicNodes":[{"type":"text","position":[1,0]},{"type":"text","position":[3,0]}]}},"default":{}}]}},"default":{}}]},{"type":"attr","position":[1,1,3,1]},{"type":"for","position":[1,1,3,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"'; --lyte-timelineview-lineCount:'",{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item"]}},"';'"]}}}},{"type":"attr","position":[0,1,1]},{"type":"if","position":[0,1,1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1]}]},"false":{"dynamicNodes":[{"type":"text","position":[1]}]}},"default":{}}]},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1]},{"type":"forIn","position":[1,1],"dynamicNodes":[{"type":"attr","position":[0]},{"type":"attr","position":[0,1],"attr":{"style":{"name":"style","helperInfo":{"name":"lyteUiTimelineViewColorCode","args":["item.color_code","this"]}}}},{"type":"attr","position":[0,1,1]},{"type":"if","position":[0,1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0]}]}},"default":{}},{"type":"attr","position":[0,1,3]},{"type":"insertYield","position":[0,1,3]},{"type":"attr","position":[0,1,5]},{"type":"if","position":[0,1,5],"cases":{"true":{"dynamicNodes":[]}},"default":{}},{"type":"attr","position":[0,1,7]},{"type":"if","position":[0,1,7],"cases":{"true":{"dynamicNodes":[]}},"default":{}},{"type":"attr","position":[0,1,9]},{"type":"if","position":[0,1,9],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0]}]}},"default":{}}]},{"type":"attr","position":[3,1]},{"type":"if","position":[3,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"';'"]}}}}]}},"default":{}}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '","item.startColumn","'; grid-column-end: span '","item.endColumn","';'"]}}}}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"'; --lyte-timelineview-lineCount:'",{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item",true,"this"]}},"'; --lyte-timelineview-lineCountMinus:'",{"type":"helper","value":{"name":"expHandlers","args":[{"type":"helper","value":{"name":"expHandlers","args":[{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item"]}},"'-'",1]}},"'+'","'px'"]}}]}}}},{"type":"componentDynamic","position":[0]}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '","item.startColumn","'; grid-column-end: span '","item.endColumn","'; '"]}}}}]}]}},"default":{}}]}},"default":{}}]}},"default":{}}]}},"default":{}},{"type":"attr","position":[5]},{"type":"if","position":[5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '","timeline.length"]}}}}]}},"default":{}},{"type":"attr","position":[7],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '","timeline.length"]}}}},{"type":"attr","position":[7,1]},{"type":"forIn","position":[7,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'grid-row: '","item.index"]}}}},{"type":"attr","position":[0,1]},{"type":"attr","position":[0,3]},{"type":"attr","position":[0,7]},{"type":"text","position":[0,7,0]}]},{"type":"attr","position":[7,3,1]},{"type":"if","position":[7,3,1],"cases":{"true":{"dynamicNodes":[{"type":"componentDynamic","position":[1]}]},"false":{"dynamicNodes":[{"type":"insertYield","position":[1]}]}},"default":{}}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'grid-column-start: 1; grid-column-end: '","timeline.length","';'"]}}}},{"type":"text","position":[1,1,0]}]}},"default":{}},{"type":"attr","position":[3,1,1]},{"type":"insertYield","position":[3,1,1]}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-column-size: '",{"type":"helper","value":{"name":"expHandlers","args":["ltPropDateWidth[ltPropView]","'+'","'px'"]}},"'; --lyte-timelineview-column-gridline-temp: '",{"type":"helper","value":{"name":"expHandlers","args":[{"type":"helper","value":{"name":"expHandlers","args":["ltPropDateWidth[ltPropView]","'+'",1]}},"'+'","'px'"]}},"' ; --lyte-timelineview-groupby-panel-width:'","ltPropGroupbyPanelWidth","';'"]}}}},{"type":"attr","position":[1,1,1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '",{"type":"helper","value":{"name":"expHandlers","args":["timeline.length","'+'",1]}},"';'"]}}}},{"type":"insertYield","position":[1,1,1,1,3]},{"type":"attr","position":[1,1,3]},{"type":"if","position":[1,1,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1]},{"type":"for","position":[1,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '","item.startColumn","'; grid-column-end: span '","item.endColumn","';'"]}}}},{"type":"text","position":[0,1,1]}]}]}},"default":{}},{"type":"attr","position":[1,1,5,1]},{"type":"for","position":[1,1,5,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '","item.startColumn","'; grid-column-end: span '","item.endColumn","'; '"]}}}},{"type":"attr","position":[0,1,1]},{"type":"if","position":[0,1,1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0]},{"type":"text","position":[3,0]}]},"false":{"dynamicNodes":[{"type":"text","position":[1,0]},{"type":"text","position":[3,0]}]}},"default":{}}]}},"default":{}}]},{"type":"attr","position":[1,1,7,1]},{"type":"for","position":[1,1,7,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"';--lyte-timelineview-lineCount:'",{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item"]}},"';'"]}}}},{"type":"attr","position":[0,1,1]},{"type":"if","position":[0,1,1],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1]}]},"false":{"dynamicNodes":[{"type":"text","position":[1]}]}},"default":{}}]},{"type":"attr","position":[1,3],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number: '",{"type":"helper","value":{"name":"expHandlers","args":["timeline.length","'+'",1]}}]}}}},{"type":"attr","position":[1,3,1]},{"type":"if","position":[1,3,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-row-end: '",{"type":"helper","value":{"name":"expHandlers","args":["groupByDataArray.rowCount","'+'",1]}}]}}}},{"type":"attr","position":[1,1]},{"type":"attr","position":[1,1,1,1]},{"type":"componentDynamic","position":[1,1,1,1]},{"type":"attr","position":[1,1,1,3]},{"type":"componentDynamic","position":[1,1,1,3]},{"type":"attr","position":[1,3],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-row-end:'","groupByDataArray.rowCount"]}}}},{"type":"attr","position":[1,3,1]},{"type":"if","position":[1,3,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[3]},{"type":"if","position":[3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"'; --lyte-timelineview-lineCount:'",{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item"]}},"';'"]}}}}]}]}},"default":{}},{"type":"attr","position":[5,1]},{"type":"for","position":[5,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-row-number: '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"';'"]}}}},{"type":"attr","position":[0,1],"attr":{"style":{"name":"style","helperInfo":{"name":"lyteUiTimelineViewColorCode","args":["item.color_code","this"]}}}},{"type":"attr","position":[0,1,1]},{"type":"if","position":[0,1,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0]}]}},"default":{}},{"type":"attr","position":[0,1,3]},{"type":"insertYield","position":[0,1,3]},{"type":"attr","position":[0,1,5]},{"type":"if","position":[0,1,5],"cases":{"true":{"dynamicNodes":[]}},"default":{}},{"type":"attr","position":[0,1,7]},{"type":"if","position":[0,1,7],"cases":{"true":{"dynamicNodes":[]}},"default":{}},{"type":"attr","position":[0,1,9]},{"type":"if","position":[0,1,9],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0]}]}},"default":{}}]},{"type":"attr","position":[5,3]},{"type":"if","position":[5,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'grid-column-start: 1; grid-column-end:'",{"type":"helper","value":{"name":"expHandlers","args":["timeline.length","'+'",1]}}]}}}}]}},"default":{}},{"type":"attr","position":[5,5,1]},{"type":"if","position":[5,5,1],"cases":{"true":{"dynamicNodes":[{"type":"componentDynamic","position":[1]}]},"false":{"dynamicNodes":[{"type":"insertYield","position":[1]}]}},"default":{}},{"type":"attr","position":[5,7,1]},{"type":"for","position":[5,7,1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'grid-row: '","item.index"]}}}},{"type":"attr","position":[0,1]},{"type":"attr","position":[0,3]},{"type":"text","position":[0,7,0]}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[3],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'grid-column-start: 1; grid-column-end: '","timeline.length","';'"]}}}},{"type":"text","position":[3,1,0]}]}},"default":{}}]}},"default":{}},{"type":"componentDynamic","position":[1]}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'grid-column-start: 1; grid-column-end: '","timeline.length","'; --lyte-timelineview-row-end: '",{"type":"helper","value":{"name":"lyteUiTimelineViewRowCount","args":["ltPropManipulatedEvent","ltPropMaxHeight"]}},"';'"]}}}},{"type":"text","position":[1,1,0]}]}},"default":{}},{"type":"attr","position":[1,5,1]},{"type":"if","position":[1,5,1],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"';'"]}}}}]}},"default":{}}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '","item.startColumn","'; grid-column-end: span '","item.endColumn","';'"]}}}}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '",{"type":"helper","value":{"name":"expHandlers","args":["index","'+'",1]}},"'; --lyte-timelineview-lineCount:'",{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item",true,"this"]}},"'; --lyte-timelineview-lineCountMinus:'",{"type":"helper","value":{"name":"expHandlers","args":[{"type":"helper","value":{"name":"expHandlers","args":[{"type":"helper","value":{"name":"lyteUiTimelineViewLineCount","args":["item"]}},"'-'",1]}},"'+'","'px'"]}}]}}}},{"type":"componentDynamic","position":[0]}]}]},"false":{"dynamicNodes":[{"type":"attr","position":[0]},{"type":"if","position":[0],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1]},{"type":"for","position":[1],"dynamicNodes":[{"type":"attr","position":[0],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["'--lyte-timelineview-col-number : '","item.startColumn","'; grid-column-end: span '","item.endColumn","'; '"]}}}}]}]}},"default":{}}]}},"default":{}}]}},"default":{}}]}},"default":{}},{"type":"attr","position":[1,7]},{"type":"if","position":[1,7],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"attr":{"style":{"name":"style","helperInfo":{"name":"concat","args":["' --lyte-timelineview-col-number: '",{"type":"helper","value":{"name":"expHandlers","args":["timeline.length","'+'",1]}},"';'"]}}}}]}},"default":{}},{"type":"attr","position":[3,1,1]},{"type":"insertYield","position":[3,1,1]}]}},"default":{}}],
_observedAttributes :["ltPropCurrentDate","ltPropView","ltPropArrowKey","ltPropWorkingDay","ltPropDateWidth","ltPropFormat","ltPropGroupby","ltPropGroup","ltPropMaxHeight","ltPropEvent","ltPropDraggable","ltPropHoverCardData","ltPropNoRecordFound","ltPropSortKey","ltPropGroupbyPanelWidth","ltPropNonWorkingDays","ltPropWeekStart","ltPropRestrict","ltPropLoaderYield","ltPropHolidaylist","ltPropHolidayObject","ltPropHolidayFormat","groupByData","ltPropManipulatedEvent","timeline","populateObject","EventIndex","populateIndex","rightIntersectionObserver","leftIntersectionObserver","headerArray","subheader","months","prevScroll"],

	data : function(){
		return {
			/**
             * @componentProperty {object} ltPropCurrentDate=newDate
             * @default new Date
             */
			ltPropCurrentDate : Lyte.attr('object',{default: new Date()}),
			/**
             * @componentProperty {month|week|quarter|day} ltPropView
             * @default month
             */
			ltPropView : Lyte.attr('string' ,{default : 'month'} ),
			/**
             * @componentProperty {string} ltPropArrowKey
             */
			ltPropArrowKey : Lyte.attr('string',{default : ''}),
			/**
             * @componentProperty {false|true} ltPropWorkingDay
			 * @default false
             */
			ltPropWorkingDay : Lyte.attr('boolean',{default : false}),
			/**
             * @componentProperty {object} ltPropDateWidth
             */
			ltPropDateWidth : Lyte.attr('object',{default : { 'day' :  220 , 'month' : 20 , 'week' : 40 , 'quarter' : 8 }}),
			/**
             * @componentProperty {string} ltPropFormat
			 * @default 'DD-MM-YYYY hh:mm A'
             */
			ltPropFormat : Lyte.attr('string',{default : 'DD-MM-YYYY hh:mm A'}),
			/**
             * @componentProperty {array} ltPropGroupby
             */
			ltPropGroupby : Lyte.attr('array',{default : []}),
			/**
             * @componentProperty {false|true} ltPropGroup
			 * @default false
             */
			ltPropGroup : Lyte.attr('boolean',{default : false}),
			/**
             * @componentProperty {number} ltPropMaxHeight
             */
			ltPropMaxHeight : Lyte.attr('number'),
			/**
             * @componentProperty {array} ltPropEvent
             */
			ltPropEvent : Lyte.attr('array',{default:[]}),
			/**
             * @componentProperty {false|true} ltPropDraggable
			 * @default false
             */
			ltPropDraggable : Lyte.attr('boolean',{default:false}),
			/**
             * @componentProperty {array} ltPropHoverCardData
             */
			ltPropHoverCardData : Lyte.attr('array',{default:[]}),
			/**
             * @componentProperty {string} ltPropNoRecordFound
             */
			ltPropNoRecordFound : Lyte.attr('string',{default:'No Record Found'}), 
			/**
             * @componentProperty {string} ltPropSortKey
             */
			ltPropSortKey: Lyte.attr('string',{default:'start'}),
			/**
             * @componentProperty {string} ltPropGroupbyPanelWidth
			 * @default 200px
             */
			ltPropGroupbyPanelWidth : Lyte.attr('string',{default: '200px'}),
			/**
             * @componentProperty {array} ltPropNonWorkingDays
			 * @default [0,6]
             */
			ltPropNonWorkingDays : Lyte.attr('array',{default : [0,6]}),
			/**
             * @componentProperty {number} ltPropWeekStart
			 * @default 0
             */
			ltPropWeekStart : Lyte.attr('number',{default: 0}),
			/**
             * @componentProperty {string} ltPropRestrict
             */
			ltPropRestrict : Lyte.attr('string',{default : ''}),
			/**
             * @componentProperty {boolean} ltPropLoaderYield
			 * @default false
             */
			ltPropLoaderYield : Lyte.attr('boolean',{default: false}),
			ltPropHolidaylist : Lyte.attr('array',{default : []}),
			ltPropHolidayObject: Lyte.attr('object',{default:{}}),
			ltPropHolidayFormat : Lyte.attr('string',{default: 'DD-MM-YYYY'}),
			groupByData : Lyte.attr('array',{default:[]}),
			ltPropManipulatedEvent : Lyte.attr('array',{default:[]}),
			timeline : Lyte.attr('array',{default : []}),
			populateObject : Lyte.attr('object',{default:{}}),
			EventIndex : Lyte.attr('number',{default:0}),
			populateIndex : Lyte.attr('number',{default:0}),
			rightIntersectionObserver : Lyte.attr('object',{default : {}}),
			leftIntersectionObserver : Lyte.attr('object',{default : {}}),
			headerArray : Lyte.attr('array',{default : []}),
			subheader : Lyte.attr('array',{default : []}),
			months :  Lyte.attr( 'array', { default : [ 'January', 'February', 'March', 'April', 'May','June' ,'July','August','September','October','November','December' ] } ),
			prevScroll: Lyte.attr('number',{default:0})
		}		
	},
	init: function(){
		var _this = this;
		var isRTL = _lyteUiUtils.getRTL();
		this.$node.removeEvent = function( evtId ){
			var _this = this.component;
			var timelineDiv = _this.$node.querySelector('div.lyteTimelineViewContentElem');
			var events = _this.getData('ltPropEvent');
			var delIdx = events.findIndex(function( elem ){
				return elem.id === evtId ? true : false;
			});
			if( delIdx !== -1 ){
				Lyte.arrayUtils(events,'removeAt',delIdx,1);
			}
			_this.updatePopulateObj( timelineDiv.scrollTop );
			_this.setTodayPosition();
		}
		this.$node.updateEvent = function( evtId  , key , value){
			var timelineDiv = _this.$node.querySelector('div.lyteTimelineViewContentElem');
			var events = _this.getData('ltPropEvent');
			var delIdx = events.findIndex(function( elem ){
				return elem.id === evtId ? true : false;
			});
			Lyte.objectUtils(events[delIdx],'add',key,value);
			if(events[delIdx]){
				_this.setEventPosition(events[delIdx]);
				_this.setarrowPosition(events[delIdx]);
			}
			_this.updatePopulateObj( timelineDiv.scrollTop );
			_this.setTodayPosition();
			
		}
		this.$node.addEvent = function( evt , index){
			var _this = this.component;
			var timelineDiv = _this.$node.querySelector('div.lyteTimelineViewContentElem');
			var events = _this.getData('ltPropManipulatedEvent');
			index = (index == undefined) ?  events.length : index;
			if(Array.isArray(evt)){
				events = events.concat(evt);
			}else{
				events.splice(index,0,evt);
			}	
			_this.setData('ltPropEvent',events);
			_this.setIndex(  _this.getData('ltPropManipulatedEvent') );			
			if(_this.getData('ltPropDraggable')){
				_this.dragDrop();
			}
			_this.setTodayPosition();
		}
		
		this.$node.addGroupEvent = function( groupHead , events , isloadmore ,insertIndex){
			var groupArr = _this.getData('groupByData');
			var index = _this.groupIndex( groupHead );
			var group = groupArr[index];
			if(insertIndex == undefined || !group.children){
				if(!group.children){
					Lyte.objectUtils(group,'add','children',[]);
				}
				insertIndex = group.children.length; 
			}
			Lyte.arrayUtils(group.children,'insertAt',insertIndex,events);
			_this.setIndex(group.children);
			var loadmore = isloadmore ? 1 : 0;
			Lyte.objectUtils(group,'add','rowCount', (group.children.length + isloadmore));
			Lyte.objectUtils(group,'add','loadmore',isloadmore);
			var accordion = $L('[group="'+groupHead+'"]',_this.$node)[0];
			if(accordion){
				var loadmore = isloadmore ? 1 : 0;
				$L('.lyteTimelineViewGroupbyAccordionBody',accordion)[0].style.height = (group.children.length + loadmore) * 30 + (group.children.length + loadmore - 1 ) * 10 + 'px';
			}
			$L.fastdom.mutate(function(){
				for(var index = 0;index < group.children.length; index++){
					_this.setEventPosition(group.children[index]);
					_this.setarrowPosition(group.children[index]);
				}
				setTimeout(function(){
					if(_this.getData('ltPropDraggable')){
						_this.dragDrop();
					}
					_this.isHasScroll();
				},10);
				$L('.lyteTimelineViewGroupbyAccordionBody',accordion).one('transitionend',function(){
					_this.setTodayPosition();
				})
				
			});
		}
		this.$node.deleteGroupEvent = function( groupHead , eventid , isloadmore){
			var groupArr = _this.getData('ltPropGroupby');
			var index = _this.groupIndex( groupHead );
			var group = groupArr[index];
			if(group.children){
				var event = $u.findWhere(group.children,{'id':eventid});
				Lyte.arrayUtils(group.children,'removeAt',event.index-1,1);
			}
			_this.setIndex(group.children);
			var loadmore = isloadmore ? 1 : 0;
			Lyte.objectUtils(group,'add','rowCount', group.children.length + loadmore);
			$L.fastdom.mutate(function(){
				var accordion = $L('[group="'+groupHead+'"]',_this.$node)[0];
				if(accordion){
					$L('.lyteTimelineViewGroupbyAccordionBody',accordion)[0].style.height =(group.rowCount) * 30 + (group.rowCount - 1 ) * 10  + 'px';
				}				
				setTimeout(function(){
					_this.setArrowAndEventPosition(true,true);
					_this.isHasScroll();
				},10)
				_this.setTodayPosition();
			});
		}
		this.$node.updateGroupEvent = function( groupHead , eventid , key , value){
			var groupArr = _this.getData('ltPropGroupby');
			var index = _this.groupIndex( groupHead );
			var group = groupArr[index];
			if(group.children){
				var event = $u.findWhere(group.children,{'id':eventid});
				Lyte.objectUtils(event,'add',key,value);
				
			}
			if(event){
				_this.setEventPosition(event);
				_this.setarrowPosition(event);
			}
			_this.setTodayPosition();
		}
		this.$node.today = function(){
			var view = _this.getData('ltPropView');
			var scroll = $L('.lyteTimelineViewContentElem',_this.$node)[0];
			var maxNoOfDate = _this.findNoOfDate(scroll,_this.getData('ltPropDateWidth')[view]);
			var todayDiv = $L('.lyteTimelineViewToday',_this.$node)[0];
			var scrollOffset = scroll.getBoundingClientRect();
			var timeline = this.getData('timeline');
			var currentDiv = $L("[data-date='"+$L.moment(_this.getData('ltPropCurrentDate')).format('DD-MM-YYYY')+"']",_this.$node)[0];
			var groupWidth = $L('.lyteTimelineViewGroupbyElementHeader',_this.$node)[0];
			groupWidth = groupWidth ? groupWidth.offsetWidth : 0;
			if(todayDiv && currentDiv){
				scroll.style.scrollBehavior = 'smooth';
				var scrolledLeft = true;
				if(scroll.scrollLeft > (scroll.scrollWidth/2)){
					scrolledLeft = false
				}
				var scrollLeft = (scrollOffset.left + groupWidth) + ((scrollOffset.width - groupWidth) / 2) - currentDiv.getBoundingClientRect().left - currentDiv.offsetWidth/2;
				if(((parseInt(currentDiv.style.getPropertyValue("--lyte-timelineview-col-number")) - maxNoOfDate) > 0 && scrolledLeft) || ((parseInt(currentDiv.style.getPropertyValue("--lyte-timelineview-col-number")) + maxNoOfDate) > (timeline.length - 1) && !scrolledLeft)){
					this.prevScroll -= scrollLeft;
					scroll.scrollLeft -= scrollLeft;
					var cur_date = $L.moment(document.elementFromPoint(scroll.getBoundingClientRect().left + groupWidth + 3, $L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date,'DD-MM-YYYY');
					this.setData('StartDateOfView',cur_date);
				}else{
					_this.generateTodayTimeline(scroll,isRTL,maxNoOfDate,view,groupWidth);
				}
			}else{
				_this.generateTodayTimeline(scroll,isRTL,maxNoOfDate,view,groupWidth);
			}
			
		}
		this.$node.navLeft = function(){
			var scroll = $L('.lyteTimelineViewContentElem',_this.$node)[0];
			var view = _this.getData('ltPropView');
			var maxNoOfDate = _this.findNoOfDate(scroll,_this.getData('ltPropDateWidth')[view]);
			scroll.style.scrollBehavior = 'smooth';
			var timeline = _this.getData('timeline');
			var startDate = _this.getData('StartDateOfView');
			var startDiv = $L("[data-date='"+startDate.format('DD-MM-YYYY')+"']",_this.$node)[0];
			if(!startDiv){
				return;
			}
			var startOffset = startDiv.getBoundingClientRect();
			var scrollOffset = scroll.getBoundingClientRect();
			var isRTL = _lyteUiUtils.getRTL();
			if((startOffset.left + startOffset.width/2) > scrollOffset.left){
				startDiv = startDiv.previousElementSibling;
				startOffset = startDiv.getBoundingClientRect();
			}
			if((parseInt(startDiv.style.getPropertyValue("--lyte-timelineview-col-number")) - maxNoOfDate) > 0   ){
				if(isRTL){
					scroll.scrollLeft -= scrollOffset.left - startOffset.left;
				}else{
					scroll.scrollLeft -= scrollOffset.right - startOffset.right + 1;
				}
			}else{
				var leftObserver = _this.getData('leftIntersectionObserver');
				if(leftObserver){
					var StartOfView = $L('[data-date="'+timeline[0].format('DD-MM-YYYY')+'"]',_this.$node)[0]
					leftObserver.observer.unobserve(StartOfView);
				}
				_this.UpdateOnLeft(scroll,_this.getData('ltPropView'));
				$L.fastdom.mutate(function(){
					startOffset = startDiv.getBoundingClientRect();
					scroll.style.scrollBehavior = 'smooth';
					if(isRTL){
						scroll.scrollLeft -= scrollOffset.left - startOffset.left;
					}else{
						scroll.scrollLeft -= scrollOffset.right - startOffset.right + 1;
					}
					
				})
			}
			
		}
		this.$node.navRight = function(){
			var scroll = $L('.lyteTimelineViewContentElem',_this.$node)[0];
			var view = _this.getData('ltPropView');
			scroll.style.scrollBehavior = 'smooth';
			var maxNoOfDate = _this.findNoOfDate(scroll,_this.getData('ltPropDateWidth')[view]);
			var timeline = _this.getData('timeline');
			var endDate = _this.getLastDayOftheViewPort();
			var endDiv = $L("[data-date='"+endDate+"']",_this.$node)[0];
			if(!endDiv){
				return;
			}
			var endOffset = endDiv.getBoundingClientRect();
			var scrollOffset = scroll.getBoundingClientRect();
			var isRTL = _lyteUiUtils.getRTL();
			if((endOffset.left + endOffset.width/2) < scrollOffset.right ){
				endDiv = endDiv.nextElementSibling;
				endOffset = endDiv.getBoundingClientRect();
			}
			if((timeline.length - 1) > (maxNoOfDate + parseInt(endDiv.style.getPropertyValue("--lyte-timelineview-col-number")) ) ){
				if(isRTL){
					scroll.scrollLeft -= scrollOffset.right - endOffset.right;
				}else{
					scroll.scrollLeft -= scrollOffset.left - endOffset.left;
				}
			}else{
				var rightObserver = _this.getData('rightIntersectionObserver');
				if(rightObserver){
					var StartOfView = $L('[data-date="'+timeline[timeline.length-1].format('DD-MM-YYYY')+'"]',_this.$node)[0]
					rightObserver.observer.unobserve(StartOfView);
				}
				_this.UpdateOnRight(scroll,_this.getData('ltPropView'));
				setTimeout(function(){
					endOffset = endDiv.getBoundingClientRect();
					scroll.style.scrollBehavior = 'smooth';
					if(isRTL){
						scroll.scrollLeft -= scrollOffset.right - endOffset.right;
					}else{
						scroll.scrollLeft -= scrollOffset.left - endOffset.left;
					}
				},100)
			}
		}
		this.$node.eventPlacement = function(event){
			_this.setEventPosition(event);
		}
		this.$node.onViewResize = function(){
			var scroll = $L('.lyteTimelineViewContentElem',_this.$node)[0];
			var view = _this.getData('ltPropView');
			var maxNoOfDate = _this.findNoOfDate(scroll,_this.getData('ltPropDateWidth')[view]);
			var style = window.getComputedStyle(scroll);
			var currDate = _this.getData('StartDateOfView');
			_this.callOnViewDateChange(currDate,maxNoOfDate,view)
		} 
		this.$node.UpdateGroupHeader = function(groupHead , key , value){
			var groupArr = _this.getData('ltPropGroupby');
			var RendergroupArr = _this.getData('groupByData');
			var index = _this.groupIndex( groupHead );
			if(groupArr[index]){
				Lyte.objectUtils(groupArr[index],'add',key,value);
				Lyte.objectUtils(RendergroupArr[index],'add',key,value);
			}
			_this.setTodayPosition();
		}
		this.generateHolidayList();
	},
	didConnect : function(){
		this.$node.classList.add('lyteTimelineViewFixedContainerHeight');
		this.intializeTimeline(true);
		if(this.getData('ltPropGroup')){
			this.addGroupByUser(0);
		}
		this.$node.rendered = true;
		var compOffset = this.$node.getBoundingClientRect();
		this.$node.position = { left : compOffset.left , top : compOffset.top};
	},
	weekStartObserver : function(){
		$L.moment.setWod(this.getData('ltPropWeekStart'));
	}.observes('ltPropWeekStart').on('init'),
	onHolidayListGenerate : function(){
		this.generateHolidayList();
		this.intializeTimeline();
	}.observes('ltPropHolidaylist'),
	onHeightChange : function(){
		this.$node.style.height = this.getData('ltPropMaxHeight') + 'px';
		if(this.$node.rendered){
			this.setTodayPosition();
		}
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		if( scroll && this.lastaccordion && this.lastaccordion.getBoundingClientRect().bottom - 50  <= (scroll.getBoundingClientRect().top + this.getData('ltPropMaxHeight'))){
			this.lastaccordion = null;
			this.addGroupByUser( this.getData('groupByData').length );
			this.setTodayPosition();
		}
	}.observes('ltPropMaxHeight').on('init'),
	intializeEvent : function(){
		this.generateEvent();
		var timelineDiv = this.$node.querySelector('div.lyteTimelineViewContentElem');
		this.updatePopulateObj( timelineDiv.scrollTop );
	}.observes('ltPropEvent.[]'),
	OnToggleGroup : function(){
		if(this.getData('ltPropGroup')){
			this.addGroupByUser(0);
		}
		this.intializeTimeline(true);
	}.observes('ltPropGroup'),
	OnToggleDragDrop : function(){
		if(this.getData('ltPropDraggable')){
			this.dragDrop();
		}else{
			var event = $L('.lyteTimelineViewEvent',this.$node);
			$L(event).draggable('destroy');
		}
	}.observes('ltPropDraggable'),
	onGroupbyDataChange : function(){
		this.setData('groupByData',[]);		
		this.addGroupByUser(0);	
	}.observes('ltPropGroupby'),
	onViewChange : function(){
		this.setData('timeline',[]);
		this.intializeTimeline();
		if(this.getMethods('onViewChange')){
			this.executeMethod('onViewChange',this.$node);
		}
	}.observes('ltPropView','ltPropDateWidth'),
	onHoverCardDataChange : function(){
		if(this.data.ltPropHoverCardData){
			var hoverCardDiv = $L('.lyteTimelineViewHoverCardDiv',this.$node)[0];
			var hoverCard = $L('.lyteTimelineViewHoverCard',hoverCardDiv)[0];
			hoverCard.classList.remove('lyte,TimelineViewHoverCardHide');
		}	
	}.observes('ltPropHoverCardData'),
	generateTodayTimeline : function(scroll,isRTL,maxNoOfDate,view,groupWidth){
		scroll.style.scrollBehavior = '';
		this.setData('timeline',[]);
		this.setTimeline(new Date());
		this.setTodayPosition();
		if(scroll.scrollLeft > (scroll.scrollWidth/2)){
			this.prevScroll = scroll.scrollWidth * (3/4);
			scroll.scrollLeft = scroll.scrollWidth * (3/4);
		}else{
			this.prevScroll = scroll.scrollWidth * (1/4);
			scroll.scrollLeft = scroll.scrollWidth * (1/4);
		}
		scroll.style.scrollBehavior = 'smooth';
		$L.fastdom.mutate(function(){
			var current_date = $L.moment(new Date());
			while(!this.isWorkingDayOnly(current_date.getDObj())){
				current_date.add(1, 'date');
			}
			var date = current_date.format('DD-MM-YYYY');	
			var Date_div = $L('[data-date="'+ date +'"]',this.$node)[0];
			if(this.getData('ltPropView') == 'quarter'){
				current_date.startOf('month');
			}
			date = current_date.format('DD-MM-YYYY');
			Date_div = $L('.lyteTimelineViewTodayText',this.$node)[0];
			var subGroupHeader = groupWidth;
			var scrollLeft = scroll.scrollLeft;
			if(isRTL){
				this.prevScroll += Date_div.getBoundingClientRect().right - (scroll.getBoundingClientRect().right - subGroupHeader) + (scroll.offsetWidth - subGroupHeader)/2 - Date_div.offsetWidth/2; 
				scrollLeft += Date_div.getBoundingClientRect().right  - (scroll.getBoundingClientRect().right - subGroupHeader) + (scroll.offsetWidth - subGroupHeader)/2 - Date_div.offsetWidth/2 ;
				var cur_date = $L.moment(document.elementFromPoint(scroll.getBoundingClientRect().right - subGroupHeader - 3, $L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date,'DD-MM-YYYY');

			}else{
				this.prevScroll += Date_div.getBoundingClientRect().left - (scroll.getBoundingClientRect().left + subGroupHeader) - (scroll.offsetWidth - subGroupHeader)/2 + Date_div.offsetWidth/2;
				scrollLeft += Date_div.getBoundingClientRect().left  - (scroll.getBoundingClientRect().left + subGroupHeader) - (scroll.offsetWidth - subGroupHeader)/2 + Date_div.offsetWidth/2;
				var cur_date = $L.moment(document.elementFromPoint(scroll.getBoundingClientRect().left + subGroupHeader + 3, $L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date,'DD-MM-YYYY');
			}
			this.setData('StartDateOfView',cur_date);
			this.callOnViewDateChange(cur_date,maxNoOfDate,view,this.findDayCounts());
			this.intializeInfinteScroll(current_date,this.getData('ltPropView'));
			this.setArrowAndEventPosition(true,true);
			scroll.scrollLeft = scrollLeft;
		}.bind(this));
	},
	generateHolidayList : function(){
		var holidayObj = $u.clone(this.getData('ltPropHolidayObject'));
		var holidayList = this.getData('ltPropHolidaylist');
		var format = this.getData('ltPropHolidayFormat')
		holidayList && holidayList.forEach(function(date){
			date = $L.moment(date,format).getDObj();
			var year = date.getFullYear();
			var month = date.getMonth() + 1;
			var dateNo = date.getDate();
			holidayObj[year] = holidayObj[year] ? holidayObj[year] : {};
			holidayObj[year][month] = holidayObj[year][month] ? holidayObj[year][month] : {};
			holidayObj[year][month][dateNo] =  holidayObj[year][month][dateNo] == undefined ? true : false;
		});
		this.setData('ltPropHolidayObject',holidayObj);
	},
	intializeTimeline : function(init){
		var view = this.getData('ltPropView');
		var _this = this;
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		var isRTL = _lyteUiUtils.getRTL();
		var currentDate = $L.moment( new Date(this.getData('ltPropCurrentDate').toString()) );
		var maxNoOfDate = this.findNoOfDate(scroll,this.getData('ltPropDateWidth')[view]);	
		this.setTimeline(undefined,undefined,init);
		if(view == 'quarter'){
			currentDate = currentDate.startOf('month');
		}else{
			while(!this.isWorkingDayOnly(currentDate.getDObj())){
				currentDate.add(1, 'date')
			}	
		}	
		currentDate = currentDate.format('DD-MM-YYYY');
		_this.prevScroll = undefined;
		scroll.scrollLeft = 0;
		var intersectionMonth =  $L('.lyteTimelineViewTodayText',_this.$node)[0];
		this.setTodayPosition();
		var subGroupHeader = parseInt( this.getData('ltPropGroupbyPanelWidth'));
		subGroupHeader = this.getData('ltPropGroup') ? subGroupHeader : 0;
		if(isRTL){
			var scrollLeft =   intersectionMonth.getBoundingClientRect().right - (scroll.getBoundingClientRect().right - subGroupHeader) + (scroll.offsetWidth - subGroupHeader)/2 - intersectionMonth.offsetWidth/2 ; 
		}else{
			var scrollLeft =   intersectionMonth.getBoundingClientRect().left - (scroll.getBoundingClientRect().left + subGroupHeader) - (scroll.offsetWidth - subGroupHeader)/2 + intersectionMonth.offsetWidth/2 ; 
		}
		scroll.scrollLeft = scrollLeft;
		var groupWidth = $L('.lyteTimelineViewGroupbyElementHeader',_this.$node)[0];
		groupWidth = groupWidth ? groupWidth.offsetWidth : 0;
		setTimeout(function(){
			if(isRTL){
				var currDate = $L.moment(document.elementFromPoint((scroll.getBoundingClientRect().right - 2 - subGroupHeader),$L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date,'DD-MM-YYYY');
				_this.prevScroll = scroll.scrollLeft - ( scroll.getBoundingClientRect().right - groupWidth - $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0].getBoundingClientRect().right);
			}else{
				var currDate = $L.moment(document.elementFromPoint((scroll.getBoundingClientRect().left + 2 + subGroupHeader),$L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date,'DD-MM-YYYY');
				_this.prevScroll = scroll.scrollLeft - ( scroll.getBoundingClientRect().left + groupWidth - $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0].getBoundingClientRect().left);
			}
			_this.callOnViewDateChange(currDate,maxNoOfDate,view,_this.findDayCounts());
			_this.setData('StartDateOfView',currDate);
			if(!init){
				_this.setArrowAndEventPosition(true,true);
			}
			_this.intializeInfinteScroll(_this.getData('ltPropCurrentDate'),view,_this.findDayCounts(),init);
			if(_this.getData('ltPropDraggable')){
				_this.dragDrop();
			}
		},10)
		this.generateEvent(init);
		
	},
	isHasScroll : function(){
		var container = this.$node.querySelector('.lyteTimelineViewContentElem');
		var lyteTimelineViewLastAccordion = $L('.lyteTimelineViewLastAccordion .lyteTimelineViewGroupbyAccordionBody',this.$node);
		if(lyteTimelineViewLastAccordion[0] && lyteTimelineViewLastAccordion[0].getBoundingClientRect().bottom <= container.getBoundingClientRect().top + this.getData('ltPropMaxHeight')){
			container.classList.add('lyteTimelineViewNoScroll');
		}else{
			container.classList.remove('lyteTimelineViewNoScroll');
		}
	},
	findDayCounts : function(){
		return parseInt(parseInt(this.getData('ltPropGroupbyPanelWidth'))/this.getData('ltPropDateWidth')[this.data.ltPropView]);
	},
	getLastDayOftheViewPort : function(){
		if(_lyteUiUtils.getRTL()){
			var endDate = document.elementFromPoint($L('.lyteTimelineViewContentElem',this.$node)[0].getBoundingClientRect().left  ,$L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date;
		}else{
			var endDate = document.elementFromPoint($L('.lyteTimelineViewContentElem',this.$node)[0].getBoundingClientRect().right - _lyteUiUtils.getScrollBarWidth() - 2 ,$L('.lyteTimelineViewHeaderElem',this.$node)[0].getBoundingClientRect().top).dataset.date;
		}
		return endDate;
	},
	callOnViewDateChange : function(currDate,maxDate,view,count){
		var endDate = this.getLastDayOftheViewPort();
		endDate = $L.moment(endDate,'DD-MM-YYYY');
		if(this.getMethods('onViewDateChange')){
			this.executeMethod('onViewDateChange',currDate.format('DD-MM-YYYY'),endDate.format('DD-MM-YYYY'));
		}
	},
	dragEventCondition : function(draggableElement,timelineDateDivWidth,currentDiv,width_diff,E,originelem,prevClientX,clientX,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events,isfromDrag){		
		var isRTL = _lyteUiUtils.getRTL();
		var scroll =  $L('.lyteTimelineViewContentElem',this.$node)[0];
		var view = this.getData('ltPropView');
		if(view == 'quarter'){
            var dateWidth = this.getData('ltPropDateWidth')[view];
            currentDiv = this.$node.currentDiv;
            var currentDivLeft = currentDiv.getBoundingClientRect();
            var currentDivRight = currentDivLeft.right;
            currentDivLeft = currentDivLeft.left;
            var draggableElementLeft = draggableElement.getBoundingClientRect();
			var draggableElementRight = draggableElementLeft.right;
			draggableElementLeft = draggableElementLeft.left;
            if(this.isDraggableElementexeccedPrevElem(currentDivLeft,draggableElementLeft,isRTL,currentDiv,draggableElementRight,scroll)){
                this.$node.prevDiv = this.$node.currentDiv;
                this.$node.currentDiv = this.getPrevCurrentelem(currentDiv,isRTL);
                currentDiv = this.$node.currentDiv;
				if(isRTL && !isfromDrag){
					DragStartLeft = (currentDiv.getBoundingClientRect().right - originelem.offsetParent.getBoundingClientRect().left - draggableElement.offsetWidth);
				}else{
					DragStartLeft = (currentDiv.getBoundingClientRect().right - originelem.offsetParent.getBoundingClientRect().left);
				}            
            }else if( this.isDraggableElementexeccedNxtElem(currentDivRight,draggableElementLeft,isRTL,currentDiv,draggableElementRight,scroll) ){
                this.$node.prevDiv =this.$node.currentDiv;
                this.$node.currentDiv =this.getNxtCurrentelem(currentDiv,isRTL);
                currentDiv = this.$node.currentDiv;
				if(isRTL && !isfromDrag){
					DragStartLeft =   (currentDiv.getBoundingClientRect().left - originelem.offsetParent.getBoundingClientRect().left - draggableElement.offsetWidth)  ;
				}else{
					DragStartLeft =   (currentDiv.getBoundingClientRect().left - originelem.offsetParent.getBoundingClientRect().left);
				}
            }
			if(!isfromDrag){
				if( (prevClientX - clientX) >=  dateWidth){
					var diff = parseInt((prevClientX - clientX)/dateWidth);
					DragStartLeft -=  (diff * dateWidth) ;
					E.style.left = DragStartLeft + 'px'; 
					this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
				}else if( (clientX - prevClientX) >=  dateWidth ){
					var diff = parseInt((clientX - prevClientX)/dateWidth);
					DragStartLeft +=   (diff * dateWidth) ; 
					E.style.left = DragStartLeft + 'px';
					this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);

				}
			}
            E.style.left = DragStartLeft + 'px';
            return {start : DragStartLeft , current : currentDiv};
        }else{
            if(isRTL){
                if(currentDiv.getBoundingClientRect().left > draggableElement.getBoundingClientRect().right && currentDiv.nextElementSibling ){
					this.$node.currentDiv = currentDiv.nextElementSibling;
					var css = window.getComputedStyle(this.$node.currentDiv);
					E.style.gridColumnStart = parseInt(css.gridColumn);
					E.style.gridColumnEnd = parseInt(css.gridColumn) + width_diff;
					this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
                }else if((currentDiv.getBoundingClientRect().right + timelineDateDivWidth/2) < draggableElement.getBoundingClientRect().right  ){
					if(currentDiv.previousElementSibling){
						this.$node.currentDiv = currentDiv.previousElementSibling;
						var css = window.getComputedStyle(this.$node.currentDiv);
						E.style.gridColumnStart = parseInt(css.gridColumn);
						E.style.gridColumnEnd = parseInt(css.gridColumn) + width_diff;
					}else{
						var leftObserver = this.getData('leftIntersectionObserver');
						if(leftObserver){
							var StartOfView = $L('[data-date="'+this.data.timeline[0].format('DD-MM-YYYY')+'"]',this.$node)[0]
							leftObserver.observer.unobserve(StartOfView);
						}
						this.UpdateOnLeft(scroll,this.getData('ltPropView'))
					}
					this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
                }
            }else{
                if((currentDiv.getBoundingClientRect().left - timelineDateDivWidth/2) > (draggableElement.getBoundingClientRect().left)  ){
					if(currentDiv.previousElementSibling){
						this.$node.currentDiv = currentDiv.previousElementSibling;
						var css = window.getComputedStyle(this.$node.currentDiv);
						E.style.gridColumnStart = parseInt(css.gridColumn);
						E.style.gridColumnEnd = parseInt(css.gridColumn) + width_diff;
					}else{
						var leftObserver = this.getData('leftIntersectionObserver');
						if(leftObserver){
							var StartOfView = $L('[data-date="'+this.data.timeline[0].format('DD-MM-YYYY')+'"]',this.$node)[0]
							leftObserver.observer.unobserve(StartOfView);
						}
						this.UpdateOnLeft(scroll,this.getData('ltPropView'))
					}
					this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
                }else if( (currentDiv.getBoundingClientRect().right ) < (draggableElement.getBoundingClientRect().left) && currentDiv.nextElementSibling){
                    this.$node.currentDiv = currentDiv.nextElementSibling;
                    var css = window.getComputedStyle(this.$node.currentDiv);
                    E.style.gridColumnStart = parseInt(css.gridColumn);
                    E.style.gridColumnEnd = parseInt(css.gridColumn) + width_diff;
					this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
                }
            }
            return {start : 0 , current : this.$node.currentDiv};
        }
		
	},
	dragDrop : function(){
		var _this = this;
		var event = $L('.lyteTimelineViewEvent',this.$node).not('.draggable-element').toArray();
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		var placeholder;
		var events;
		var timelineDateDivWidth = $L('.lyteTimelineViewHeaderElem',this.$node)[0].offsetWidth;
		var prevClientX;
		var parent;
		var DragStartLeft;
		var animationFrame;
		var groupName;
		var Usergroup;
		var StartdaysInBetween = 0;
		var EnddaysInBetween = 0;
		var isRTL = _lyteUiUtils.getRTL();
		if(event.length){
			var returnObj;
			var scrollAnimation = function(clientX,scroll,scrollLeft,scrollRight,timelineDateDivWidth,draggableElement,currentDiv,width_diff,E,originelem,prevScroll,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events){
				if( clientX >= (scrollRight - 50) ){
					prevScroll = scroll.scrollLeft;
					scroll.scrollLeft +=  10;
					returnObj = _this.dragEventCondition(draggableElement,timelineDateDivWidth,currentDiv,width_diff,E,originelem,prevScroll,scroll.scrollLeft,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events);
				}else if( (clientX) <= ( scrollLeft) ){
					prevScroll = scroll.scrollLeft;
					scroll.scrollLeft -=   10;
					returnObj = _this.dragEventCondition(draggableElement,timelineDateDivWidth,currentDiv,width_diff,E,originelem,prevScroll,scroll.scrollLeft,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events);
				}else{
					cancelAnimationFrame(animationFrame);
					return;
				} 
				animationFrame = window.requestAnimationFrame(scrollAnimation.bind(this,clientX,scroll,scrollLeft,scrollRight,timelineDateDivWidth,draggableElement,returnObj.current,width_diff,E,originelem,scroll.scrollLeft,returnObj.start,StartdaysInBetween,EnddaysInBetween,events))
			}
			$L(event).draggable({
				scrollDivY : '',
				onStart : function ( element , event) {
					timelineDateDivWidth = $L('.lyteTimelineViewHeaderElem',this.$node)[0].offsetWidth;
					var elem = event.target;
					while(!elem.classList.contains('lyteTimelineViewEvent') && elem.tagName !== 'LYTE-YIELD'){
						elem = elem.parentElement;
					}
					if(elem.tagName == 'LYTE-YIELD' && window.getComputedStyle(elem).position == 'absolute'){
						return false;
					}
				},
				helper : function(elem){
					var cloneNode = elem.cloneNode(true);
					cloneNode.style.right = '';
					if( _this.getData('ltPropGroup') ){
						var accordion = elem.closest('lyte-timeline-view-accordion');
						var container = $L('.lyteTimelineViewEventsContainer',accordion)[0];
					}else{
						var container = $L('.lyteTimelineViewEventsContainer',this.$node)[0];
					}
					cloneNode.style.height = elem.offsetHeight +'px';
					cloneNode.style.width = elem.offsetWidth + 'px';
					placeholder = document.createElement('div');
					var css = window.getComputedStyle(elem.parentElement);
					placeholder.style.gridRow = css.gridRow;
					placeholder.style.gridColumnStart = css.gridColumnStart;
					placeholder.style.gridColumnEnd = css.gridColumnEnd;
					placeholder.style.zIndex = 5;
					placeholder.style.border ='1px dashed black';
					placeholder.style.height = elem.offsetHeight +'px';
					placeholder.style.block = 'flex';
					if(_this.getData('ltPropView') == 'quarter'){
						placeholder.style.position = 'absolute';
						placeholder.style.left = elem.offsetLeft +'px';
						placeholder.style.width = elem.offsetWidth + 'px';
						elem.parentElement.appendChild(placeholder);
					}else{
						container.appendChild(placeholder);
					}
					if( elem.closest('.lyteTimelineViewEventDiv') && elem.closest('.lyteTimelineViewEventDiv').classList.contains('lyteTimeLineViewNoEnd')){
						cloneNode.classList.add('lyteTimeLineViewNoEnd');
					}
					cloneNode.classList.add('lyteTimelineViewEventDrag');
					return cloneNode;
				},
				restrict : '.lyteTimelineViewDragRestrict',
				appendTo : '.lyteTimelineViewTable',
				onDragStart : function(draggableElement,handleElement,placeholder,event,originelem){
					var view = _this.getData('ltPropView');
					parent = originelem.parentElement;
					originelem.parentElement.classList.add('lyteTimelineViewDragSourceElem');
					var id = originelem.parentElement.getAttribute('id');
					DragStartLeft = originelem.offsetLeft;
					events = $u.findWhere(_this.getData('ltPropManipulatedEvent'),{'id':id});
					if(_this.data.ltPropGroup){
						var groupArr = _this.getData('ltPropGroupby');
						groupName = originelem.closest('lyte-timeline-view-accordion').getAttribute('group');
						var index = _this.groupIndex( groupName );
						Usergroup = groupArr[index];
						events = $u.findWhere(groupArr[index].children,{'id':id});
					}
					var startDate = $L.moment(events.start,_this.getData('ltPropFormat'));
					while(!_this.isWorkingDayOnly(startDate.getDObj())){
						startDate.add(1, 'date')
					}
					if(events.end){
						var endDate = $L.moment(events.end,_this.getData('ltPropFormat'));
						while(!_this.isWorkingDayOnly(endDate.getDObj())){
							endDate.subtract(1, 'date')
						}
						var endDiv = $L('[data-date="'+endDate.format('DD-MM-YYYY')+'"]');
						if(view !== 'quarter'){
							if(!endDiv[0]){
								EnddaysInBetween = _this.daysInBetween($L.moment(events.end,_this.getData('ltPropFormat')).getDObj(), _this.data.timeline[_this.data.timeline.length - 1].getDObj()) - 1;
							}
						}
					}
					if(_this.getData('ltPropView') == 'quarter'){
						startDate.startOf('month');
					}
					var startDiv = $L('[data-date="'+startDate.format('DD-MM-YYYY')+'"]');
					if(!startDiv[0]){
						StartdaysInBetween = _this.daysInBetween( _this.data.timeline[0].getDObj(),$L.moment(events.start,_this.getData('ltPropFormat')).getDObj());
					}
					var headerElem = $L('.lyteTimelineViewHeaderElem',_this.$node);
					prevClientX = event.clientX;
					var startDate = parseInt(window.getComputedStyle(originelem.closest('.lyteTimelineViewEventDiv')).getPropertyValue('--lyte-timelineview-column-start'));
					_this.$node.currentDiv = headerElem[startDate - 1];
					_this.$node.draggableDiv = originelem.closest('.lyteTimelineViewEventDiv');
					if(_this.getMethods('onEventDragStart')){
						_this.executeMethod('onEventDragStart',_this.$node,events,groupName,draggableElement);
					}
				},
				onDrag: function (draggableElement,handleElement,event,originelem){
					timelineDateDivWidth = $L('.lyteTimelineViewHeaderElem',this.$node)[0].offsetWidth;
					var clientX = event.clientX;
					var E = placeholder;
					var currentDiv = _this.$node.currentDiv;
					var date= $L.moment(currentDiv.dataset.date,'DD-MM-YYYY');
					var width_diff = parseInt(E.getBoundingClientRect().width/timelineDateDivWidth);
					var subHeader = $L('.lyteTimelineViewGroupbySubgroup',_this.$node)[0];
					var scrollLeft = scroll.getBoundingClientRect().left;
					var scrollRight = scroll.getBoundingClientRect().right;
					var view = _this.getData('ltPropView');
					if(!isRTL){
						scrollLeft += subHeader ? subHeader.offsetWidth : 0;
					}else{
						scrollRight -= subHeader ? subHeader.offsetWidth : 0;
					}
					if(view == 'quarter'){
						var dateWidth = _this.getData('ltPropDateWidth')[view];
						var prevScroll = scroll.scrollLeft;
						DragStartLeft = _this.dragEventCondition(draggableElement,timelineDateDivWidth,currentDiv,width_diff,E,originelem,prevScroll,scroll.scrollLeft,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events,true).start;
						if( (prevClientX - clientX) >  dateWidth){
							var diff = parseInt((prevClientX - clientX)/dateWidth);
							DragStartLeft -=  (diff * dateWidth) ; 
							prevClientX = clientX;
							E.style.left = DragStartLeft + 'px';
							_this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
						}else if( (clientX - prevClientX) >  dateWidth ){
							var diff = parseInt((clientX - prevClientX)/dateWidth);
							DragStartLeft +=   (diff * dateWidth) ; 
							prevClientX = clientX;
							E.style.left = DragStartLeft + 'px';
							_this.callOnDragNextDate(isRTL,E,StartdaysInBetween,EnddaysInBetween,events,draggableElement);
						}
						if( clientX >= (scrollRight) ){
							scroll.scrollLeft += dateWidth;
							E.style.left = scrollLeft - E.offsetParent.getBoundingClientRect().left+ 'px'; 
						}else if( (clientX) <= ( scrollLeft) ){
							scroll.scrollLeft -= dateWidth;
							E.style.left = scrollLeft - E.offsetParent.getBoundingClientRect().left+ 'px'; 
						}
					}else{
						var prevScroll = scroll.scrollLeft
						_this.dragEventCondition(draggableElement,timelineDateDivWidth,currentDiv,width_diff,E,originelem,prevScroll,scroll.scrollLeft,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events);
					}
					if(animationFrame){
						cancelAnimationFrame(animationFrame);
					}
					animationFrame = window.requestAnimationFrame(scrollAnimation.bind(this,clientX,scroll,scrollLeft,scrollRight,timelineDateDivWidth,draggableElement,currentDiv,width_diff,E,originelem,scroll.scrollLeft,DragStartLeft,StartdaysInBetween,EnddaysInBetween,events))
					return true;
				},
				onStop : function(draggableElement,destination,belowEle,Event,index,originelem){
					if(animationFrame){
						cancelAnimationFrame(animationFrame);
					}
					parent.classList.remove('lyteTimelineViewDragSourceElem');
					_this.$node.draggableDiv = null;
					var DateObj = _this.getDragEventDate(isRTL,placeholder,StartdaysInBetween,EnddaysInBetween,events);
					var startDate = DateObj.startDate;
					var endDate = DateObj.endDate;
					if(_this.getData('ltPropView')== 'quarter'){						
						if(isRTL){
							originelem.style.right = placeholder.offsetParent.getBoundingClientRect().right - placeholder.getBoundingClientRect().right  + "px";
						}else{
							originelem.style.left = placeholder.offsetLeft + "px";
						}
					}else{
						var placeholderStyle = window.getComputedStyle(placeholder);	
						originelem.parentElement.style.visibility = '';
						originelem.style.left = '';
						originelem.parentElement.style.width = '';	
						originelem.parentElement.style.setProperty('--lyte-timelineview-column-start',parseInt(placeholderStyle.gridColumnStart) );
						originelem.parentElement.style.setProperty('--lyte-timelineview-column-end',parseInt(placeholderStyle.gridColumnEnd) );
					}
					var value;
					placeholder.remove();
					if(_this.getMethods('onEventDragStop')){
						value = _this.executeMethod('onEventDragStop',startDate,endDate,_this.$node,events,Usergroup);
					}
					draggableElement.style.zIndex = ''; 
					if(value == false){
						_this.setArrowAndEventPosition(true,true)
					}
					draggableElement.remove();
				}
			})	
		}

	},
	callOnDragNextDate : function(isRTL,placeholder,StartdaysInBetween,EnddaysInBetween,events,draggableElement){
		var DateObj = this.getDragEventDate(isRTL,placeholder,StartdaysInBetween,EnddaysInBetween,events);
		if(this.getMethods('onEventDrag')){
			this.executeMethod('onEventDrag',DateObj.startDate,DateObj.endDate,events,draggableElement);
		}
	},
	getDragEventDate : function(isRTL,E,StartdaysInBetween,EnddaysInBetween,events){
		var currentDate = this.$node.currentDiv;
		var startDate = $L.moment(currentDate.dataset.date,'DD-MM-YYYY');
		var view = this.getData('ltPropView');
		var timelineDateDivWidth = this.getData('ltPropDateWidth')[view];
		var endDate;
		if(this.getData('ltPropView')== 'quarter'){
			var noOfDays = this.getCurrentMonthDays(startDate.get('month')+1,startDate.getDObj().getFullYear());
			var dateWidth = currentDate.offsetWidth / noOfDays;
			if(isRTL){
				var width_diff = Math.round((currentDate.getBoundingClientRect().right - E.getBoundingClientRect().right)/dateWidth);
			}else{
				var width_diff =  Math.round((E.getBoundingClientRect().left - currentDate.getBoundingClientRect().left)/dateWidth);
			}
			while(!this.isWorkingDayOnly(startDate.getDObj())){
				startDate.add(1,'date');
			}
			if(width_diff){
				var count = width_diff;
				while(count > 0){
					while(!this.isWorkingDayOnly(startDate.getDObj())){
						startDate.add(1,'date');
					}								
					count--;
					startDate.add(1,'date');
				}
			}
			while(!this.isWorkingDayOnly(startDate.getDObj())){
				startDate.add(1,'date');
			}
			if(StartdaysInBetween !== 0){
				startDate.subtract(StartdaysInBetween,'date');
				StartdaysInBetween = 0;
			}
			if(events.end){
				var diff =  this.daysInBetween( startDate.getDObj(),$L.moment( events.start, this.getData('ltPropFormat') ).getDObj());
				endDate = $L.moment(events.end, this.getData('ltPropFormat'));
				endDate.add(diff,'date');
			}
		}else{
			var width_diff = parseInt(E.getBoundingClientRect().width/timelineDateDivWidth) - 1;
			endDate = $L.moment(new Date(startDate.getDObj().toString()));
			if(isRTL){
				var count = width_diff;
				while(count > 0){
					endDate.add(1,'date');
					while(!this.isWorkingDayOnly(endDate.getDObj())){
						endDate.add(1,'date');
					}
					count--;
				}
			}else{
				var count = width_diff;
				while(count > 0){
					endDate.add(1,'date');
					while(!this.isWorkingDayOnly(endDate.getDObj())){
						endDate.add(1,'date');
					}
					count--;
				}
				
			}
			if(StartdaysInBetween !== 0){
				startDate.subtract(StartdaysInBetween,'date');
				if(this.data.ltPropView == 'week'){
					startDate.add( 1,'date');
				}
				StartdaysInBetween = 0;
			}
			if(EnddaysInBetween !== 0 ){
				endDate.add(EnddaysInBetween,'date');
				EnddaysInBetween = 0;
			}
		}
		if(!events.end){
			endDate = undefined;
		}
		return {'startDate' : startDate, 'endDate' : endDate};
	},
	getPrevCurrentelem : function(currentDiv,isRTL){
		if(isRTL){
			return currentDiv.nextElementSibling;
		}else{
			return currentDiv.previousElementSibling;
		}
	},
	getNxtCurrentelem : function(currentDiv,isRTL){
		if(isRTL){
			return currentDiv.previousElementSibling;
		}else{
			return currentDiv.nextElementSibling;
		}
	},
	isDraggableElementexeccedNxtElem : function(currentDivRight,draggableElementLeft,isRTL,currentDiv,draggableElementRight,scroll){
		if(isRTL){
			if(currentDivRight < draggableElementRight){
				if(!currentDiv.previousElementSibling){
					var leftObserver = this.getData('leftIntersectionObserver');
					if(leftObserver){
						var StartOfView = $L('[data-date="'+this.data.timeline[0].format('DD-MM-YYYY')+'"]',this.$node)[0]
						leftObserver.observer.unobserve(StartOfView);
					}
					this.UpdateOnLeft(scroll,this.getData('ltPropView'))
				}else{
					return true;
				}
			}
			return false;
		}else{
			return currentDivRight < draggableElementLeft && currentDiv.nextElementSibling;
		}
	},
	isDraggableElementexeccedPrevElem : function(currentDivLeft,draggableElementLeft,isRTL,currentDiv,draggableElementRight,scroll){
		if(isRTL){
			return currentDivLeft > draggableElementRight && currentDiv.nextElementSibling;
		}else{
			if(currentDivLeft > draggableElementLeft){
				if(!currentDiv.previousElementSibling){
					var leftObserver = this.getData('leftIntersectionObserver');
					if(leftObserver){
						var StartOfView = $L('[data-date="'+this.data.timeline[0].format('DD-MM-YYYY')+'"]',this.$node)[0]
						leftObserver.observer.unobserve(StartOfView);
					}
					this.UpdateOnLeft(scroll,this.getData('ltPropView'))
				}else{
					return true;
				}
			}
			return false;
		}
	},
	generateEvent : function(init){
		var view = this.getData('ltPropView');
		var events = $u.clone(this.getData('ltPropEvent'));
		var group = this.getData('ltPropGroup');	
		if(!group){	
			this.setIndex( events );
			this.setData('ltPropManipulatedEvent',events);
			this.intializeVerticalScroll(init);
		}
		if(init){
			this.addEventForVerticalScroll();
		}
	},
	groupIndex : function(event){
		var groupArr = this.getData('groupByData');
		var returnVal = -1;
		groupArr.forEach(function(group, index){
			if( event ===  group.systemValue ){
				returnVal = index;
			}
		});
		return returnVal;
	},
	removerIntersectionObserver : function(){
		var leftObserver = this.getData('leftIntersectionObserver');
		if( leftObserver ){
			leftObserver.observer.unobserve(leftObserver.target);
		}
		var rightObserver = this.getData('leftIntersectionObserver');
		if( rightObserver ){
			rightObserver.observer.unobserve(rightObserver.target);
		}
	},
	sortEvents: function( events ){
		var key = this.getData('ltPropSortKey');
		
		if( this.getMethods('sortFn') ){	//user should return a fn inside their callback fn
			var _this = this;
			events.sort( function(eventA, eventB){
				return _this.executeMethod('sortFn',eventA,eventB); 
			});
		}
		else if( key === 'start' || key === 'end' ){
			events.sort( this.sortFnBasedOnTime.bind(this) );
		}
		else{
			events.sort( this.sortFnBasedOnNumbers.bind(this) );
		}
		return events;
	},
	sortFnBasedOnTime: function( evtA, evtB ){
		var key = this.getData('ltPropSortKey');
		var format = this.getData('ltPropFormat');
		
		var objA = $L.moment( evtA[key], format );
		var objB = $L.moment( evtB[key], format );
		
		if( objA && objB ){
			if( objA.isSame( objB ) ){ 
				return 0;
			}
			if( !objA.fromNow( objB ).past ) {
				return -1;
			}
			else{
				return 1;
			}
		  
		}
		
		return 0;
	},
	sortFnBasedOnNumbers: function( evtA, evtB ){
		var key = this.getData('ltPropSortKey');
		
		var objA = evtA[key];
		var objB = evtB[key];
		
		if( objA && objB ){
			if( objA === objB ){ 
				return 0;
			}
			if( objA < objB ) {
				return -1;
			}
			else{
				return 1;
			}
		  
		}
		
		return 0;
	},
	setIndex: function( events ){
		var value = 3;
		if( this.getData('ltPropGroup') ){
			value = 1;
		}
		for( var ind=0;ind<events.length;ind++ ){
			Lyte.objectUtils( events[ind], 'add', 'index', value++);
		}
	},
	setTimeline : function( date ,fromArrow ,init ){
		var view = this.getData('ltPropView');
		var currentDate = date ? new Date(date.toString()) : new Date(this.getData('ltPropCurrentDate').toString());
		var outerDiv = $L('.lyteTimelineViewContentElem',this.$node)[0];
		var maxNoOfDate = this.findNoOfDate(outerDiv,this.getData('ltPropDateWidth')[view]);
		var isweek = false;
		var isQuarterView = false;
		this.setData('StartDateOfView',$L.moment(new Date(currentDate.toString())))
		if( view == 'month' ){
			maxNoOfDate *= 6;
			currentDate.setDate( currentDate.getDate() - ( maxNoOfDate / 2 ) );
			var startDate = new Date( currentDate.toString() );
			currentDate.setMonth(currentDate.getMonth()-1);
			currentDate = $L.moment(currentDate).startOf('month').getDObj();
			maxNoOfDate += this.daysInBetween(startDate,currentDate);
		}else if(view == 'day'){
			maxNoOfDate *= 6;
			currentDate.setDate( currentDate.getDate() - ( maxNoOfDate / 2) );
			var startDate = new Date( currentDate.toString() );
			currentDate.setMonth(currentDate.getMonth()-1);
			currentDate = $L.moment(currentDate).startOf('month').getDObj();
			maxNoOfDate += this.daysInBetween(startDate,currentDate);
		}
		else if( view == 'week' ){
			maxNoOfDate *= 6;
			currentDate.setDate( currentDate.getDate() - ( maxNoOfDate / 2 ) );
			var startDate = new Date( currentDate.toString() );
			isweek = true;
			currentDate = this.startOfWeek(currentDate);
			maxNoOfDate += this.daysInBetween(startDate,currentDate);
		}else if(view == 'quarter'){
			maxNoOfDate *= 6;
			currentDate.setMonth( currentDate.getMonth() - ( maxNoOfDate / 2  ) );
			var startDate = new Date( currentDate.toString() );
			isQuarterView = true;
			currentDate = new Date(currentDate.getFullYear(),0,1);
			maxNoOfDate += startDate.getMonth() - currentDate.getMonth();
		}
		var timelineHeader = this.generateTimeline( currentDate , maxNoOfDate , view , isweek  , isQuarterView ,'',fromArrow);
		this.setData('headerArray',timelineHeader.headerArray);
		this.setData('timeline',timelineHeader.timeline);
		if(!init){
			this.setTodayPosition();
		}
	},
	intializeVerticalScroll : function(init){
		var event =  this.getData('ltPropManipulatedEvent');
		var populateObject = {};
		var scroll =  $L('.lyteTimelineViewContentElem',this.$node)[0];
		var primaryHeader = $L('.lyteTimelineViewHeaderMonthElem',this.$node)[0];
		var secondartyHeader = $L('.lyteTimelineViewHeaderElem',this.$node)[0];
		var eventShowed = Math.round((scroll.offsetHeight - primaryHeader.offsetHeight - secondartyHeader.offsetHeight)/ 40) + 3;
		this.setData('populateObject',{});
		for(var index = 0; index < eventShowed && index < event.length ;index++){
			if( event[index]){
				populateObject['elemt'+index] = event[index]; 
			}	
		}
		if(!init){
			this.setTodayPosition();
		}
		this.setData('populateObject',populateObject);
		this.setData('EventIndex',index);
		this.setData('TotalRow',index);
	},
	mousemove : function(event){
		if(this.$node){
			this.$node.position = {
				left : event.clientX,
				top : event.clientY
			}
		}
	},
	intializeInfinteScroll : function( date ,view, count , init ){	
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		var _this = this;
		var timeline = this.getData('timeline');
		var group = this.getData('ltPropGroup') ? $L('.lyteTimelineViewGroupbyElementHeader',_this.$node)[0].offsetWidth : 0;
		var isRTL = _lyteUiUtils.getRTL();
		var clearsetTimeout;
		if(init){
			scroll.addEventListener('mousemove',this.mousemove.bind(this))
			scroll.addEventListener('mouseleave',function(){
				_this.$node.position = {
					left : 0,
					top : 0 
				}
			})
			scroll.addEventListener('scroll',function(ev){	
				var view = _this.getData('ltPropView');
				var widthDiv = _this.getData('ltPropDateWidth')[view];
				var maxNoOfDate = _this.findNoOfDate(scroll,_this.getData('ltPropDateWidth')[view]);
				var maxScrollHeight = scroll.scrollHeight - scroll.offsetHeight;
				var scrollLeft = scroll.scrollLeft;
				var currDate = _this.getData('StartDateOfView');			
				if(currDate){
					widthDiv = $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',this.$node)[0];
					widthDiv = widthDiv ? widthDiv.offsetWidth : 0;
				}
				if(_this.prevScroll !== undefined){
					if(isRTL){	
						if( (scrollLeft - (_this.prevScroll - widthDiv)  ) >=  widthDiv  ){
							var diff = (scrollLeft - (_this.prevScroll - widthDiv)) / widthDiv;
							if(view == 'quarter'){
								currDate.subtract(diff,'month');
							}else{
								currDate.subtract(diff,'date');
								while(!_this.isWorkingDayOnly(currDate.getDObj())){
									currDate.subtract(diff,'date');
								}
							}
							if($L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0]){
								_this.prevScroll = scroll.scrollLeft - ( scroll.getBoundingClientRect().right - group - $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0].getBoundingClientRect().right)
								_this.callOnViewDateChange(currDate,maxNoOfDate,view,_this.findDayCounts())
							}
						}
						else if(((_this.prevScroll) - scrollLeft ) >=  widthDiv){
							var diff =( (_this.prevScroll - scrollLeft) / widthDiv);
							if(view == 'quarter'){
								diff = Math.round(diff)
								currDate.add(diff,'month');
							}else{
								currDate.add(diff,'date');
								while(!_this.isWorkingDayOnly(currDate.getDObj())){
									currDate.add(diff,'date');
								}
							}
							if($L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0]){
								_this.prevScroll = scroll.scrollLeft - ( scroll.getBoundingClientRect().right - group - $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0].getBoundingClientRect().right)
								_this.callOnViewDateChange(currDate,maxNoOfDate,view,_this.findDayCounts())
							}
						}
					}else{
						if((scrollLeft - _this.prevScroll) >= widthDiv ){
							var diff = (scrollLeft - _this.prevScroll) / widthDiv;
							if(view == 'quarter'){
								diff = Math.round(diff)
								currDate.add(diff,'month');
							}else{
								currDate.add(diff,'date');
								while(!_this.isWorkingDayOnly(currDate.getDObj())){
									currDate.add(diff,'date');
								}
							}
							if($L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0]){
								_this.prevScroll = scroll.scrollLeft - ( scroll.getBoundingClientRect().left + group - $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0].getBoundingClientRect().left )
								_this.callOnViewDateChange(currDate,maxNoOfDate,view,_this.findDayCounts())
							}
						}
						else if((_this.prevScroll - scrollLeft) >= widthDiv ){
							var diff =  parseInt((_this.prevScroll  - scrollLeft) / widthDiv);
							if(view == 'quarter'){
								diff = Math.round(diff)
								currDate.subtract(diff,'month');
							}else{
								currDate.subtract(diff,'date');
								while(!_this.isWorkingDayOnly(currDate.getDObj())){
									currDate.subtract(diff,'date');
								}
							}
							if($L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0]){
								_this.prevScroll = scroll.scrollLeft - ( scroll.getBoundingClientRect().left + group - $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',_this.$node)[0].getBoundingClientRect().left )
								_this.callOnViewDateChange(currDate,maxNoOfDate,view,_this.findDayCounts())
							}
						}
					}
				}
				
				
				if(_this.getData('ltPropGroup')){
					if( _this.lastaccordion && (_this.lastaccordion.getBoundingClientRect().bottom - 50 ) <= scroll.getBoundingClientRect().bottom && _this.getData('groupByData').length <= _this.getData('ltPropGroupby').length){
						_this.lastaccordion = null;
						_this.addGroupByUser( _this.getData('groupByData').length );
						_this.setTodayPosition();
					}else if( _this.getMethods('onEventScrollEnd')  && (maxScrollHeight - 50) < scroll.scrollTop){
						_this.executeMethod('onEventScrollEnd',_this.$node,_this.getData('ltPropGroup'));
					}
					if(scroll.scrollTop == _this.$node.prevScrollTop){
						_this.setArrowAndEventPosition(true,false);
					}else{
						_this.setArrowAndEventPosition(true,true);
					}
					
				}else{
					
					if( _this.getMethods('onEventScrollEnd')  && scroll.scrollTop && (maxScrollHeight - 50) < scroll.scrollTop && !_this.enableScroll && scroll.scrollTop !== _this.$node.prevScrollTop){
						var loading_icon = $L('.lyteTimelineViewLoading',this.$node)[0];
						var loader = $L('lyte-loader',loading_icon)[0];
						loading_icon.classList.remove('lyteTimelineViewHideLoadmore');
						if(loader){
							loader.setData('ltPropShow',true);
						}
						_this.enableScroll = true;
						var promise =  _this.executeMethod('onEventScrollEnd',_this.$node,_this.getData('ltPropGroup'));
						if(promise && promise.then){
							promise.then(function(){
								loading_icon.classList.add('lyteTimelineViewHideLoadmore');
								if(loader){
									loader.setData('ltPropShow',false);
								}
								
								_this.enableScroll = false;
							});
						}else{
							loading_icon.classList.add('lyteTimelineViewHideLoadmore');
							if(loader){
								loader.setData('ltPropShow',false);
							}
							_this.enableScroll = false;
						}
					}
					_this.setArrowAndEventPosition(true,false);
				}
				_this.HideHoverCard();
				if(clearsetTimeout){
					clearTimeout(clearsetTimeout);
					clearsetTimeout = setTimeout(function(){
						_this.showHoverCard(document.elementFromPoint(_this.$node.position.left,_this.$node.position.top))
					},100);
				}else{
					clearTimeout(clearsetTimeout);
					clearsetTimeout = setTimeout(function(){
						_this.showHoverCard(document.elementFromPoint(_this.$node.position.left,_this.$node.position.top))
					},100);
				}
				_this.$node.prevScrollTop = scroll.scrollTop;
				
			});
		}
		$L.fastdom.mutate(function(){
			var leftHead  = $L('[data-date="'+ timeline[ 0 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
			var rightHead  = $L('[data-date="'+ timeline[ timeline.length - 1 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
			_this.rightIntersectionObserver(rightHead,view);
			_this.leftIntersectionObserver(leftHead,view);
		});
	},
	leftIntersectionObserver : function(leftHead,view){
		let options = {
			root: this.$node,
			thershold : 1.0
		  };
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		var observer = new IntersectionObserver(handleIntersect, options);
		observer.observe(leftHead);
		this.setData('leftIntersectionObserver',{'observer': observer,'target': leftHead});
		var _this = this;
		function handleIntersect(entries, observer) {
			var scroll = $L('.lyteTimelineViewContentElem',_this.$node)[0];
			var entry = entries[0];
			if(entry.intersectionRatio > 0 || entry.isIntersecting){
				observer.unobserve(entry.target);
				_this.UpdateOnLeft(scroll,view,entry.target);
				
			}
		}
		return observer;
	},
	UpdateOnRight : function(scroll,view){
		var view = this.getData('ltPropView');
		var timeline = this.getData('timeline');
		var headerArray = this.getData('headerArray');
		var subheader = this.getData('subheader');
		var rightheader = this.getData('rightIntersectionObserver').target;
		var date = new Date( timeline[ timeline.length - 1  ].getDObj().toString() );
		var maxNoOfDate = this.findNoOfDate(scroll,this.getData('ltPropDateWidth')[view]);
		var isWeek = false;
		var isQuarterView = false;
		var leftObserver = this.getData('leftIntersectionObserver');
		scroll.style.scrollBehavior = '';
		if(leftObserver){
			leftObserver.observer.unobserve(leftObserver.target);
		}
		if( view == 'month'){
			date.setDate(date.getDate() +1);
		}else if(view == 'day' ){
			date.setDate(date.getDate() +1);
		}else if(view == 'week'){
			date.setDate(date.getDate() +1);
			isWeek = true;
		}else{
			date.setMonth(date.getMonth() +1);
			isQuarterView = true;
		}
		var startIndex = parseInt(headerArray[ headerArray.length - 1  ].startColumn) + parseInt(headerArray[ headerArray.length - 1  ].endColumn) - 1;
		var timelineHeader = this.generateTimeline( date , maxNoOfDate , view, isWeek, isQuarterView , startIndex );
		Lyte.arrayUtils(timeline,'insertAt',timeline.length  ,timelineHeader.timeline);
		Lyte.arrayUtils(headerArray,'insertAt',headerArray.length ,timelineHeader.headerArray);
		var count = this.removeDateSection( 0 , view , maxNoOfDate );
		var _this = this;
		$L.fastdom.mutate(function(){
			var headerElem = $L('.lyteTimelineViewHeaderElem',_this.$node);
			var width = headerElem[ headerElem.length - 1 ].getBoundingClientRect().right -  rightheader.getBoundingClientRect().right - 2;
			if(_lyteUiUtils.getRTL()){
				_this.prevScroll -= width;
				scroll.scrollLeft -= width;
			}else{
				_this.prevScroll -= width;
				scroll.scrollLeft -= width;
			}
			var leftHead  = $L('[data-date="'+ timeline[ 0 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
			var rightHead  = $L('[data-date="'+ timeline[ timeline.length - 1 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
			_this.setTodayPosition();
			_this.setArrowAndEventPosition(true,true);
			_this.rightIntersectionObserver(rightHead,view);
			_this.leftIntersectionObserver(leftHead,view);
		});
	},
	rightIntersectionObserver : function(rightHead,view){
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		
		let options = {
			root: this.$node,
			thershold : 1.0
		};
		var observer = new IntersectionObserver(handleIntersect, options);
		observer.observe(rightHead);
		this.setData('rightIntersectionObserver',{'observer': observer,'target': rightHead});
		var _this = this;
		function handleIntersect(entries, observer) {
			var scroll = $L('.lyteTimelineViewContentElem',_this.$node)[0];
			var entry = entries[0];
			if(entry.isIntersecting){
				observer.unobserve(entry.target);
				_this.UpdateOnRight(scroll);
				
			}
			
		}
		return observer;
	},
	UpdateOnLeft : function(scroll,view,target){
		var view = this.getData('ltPropView');
		var timeline = this.getData('timeline');
		var headerArray = this.getData('headerArray');
		var leftheader = this.getData('leftIntersectionObserver').target; 
		var date = new Date( timeline[ 0 ].getDObj().toString() );
		var maxNoOfDate = this.findNoOfDate(scroll,this.getData('ltPropDateWidth')[view]);
		var isWeek = false;
		var isQuarterView = false;
		var rightObserver = this.getData('rightIntersectionObserver');
		scroll.style.scrollBehavior = '';
		if(rightObserver){
			rightObserver.observer.unobserve(rightObserver.target);
		}
		if( view == 'month' ){
			var count = maxNoOfDate;
			while(count){
				date.setDate(date.getDate()-1)
				while(!this.isWorkingDayOnly(date)){
					date.setDate(date.getDate()-1)
				}
				count--;
			}
			var startDate = new Date( date.toString() );
			date =  new Date(date.getFullYear(), date.getMonth(), 1);
			while(date.getTime() !== startDate.getTime()){
				if(!this.isWorkingDayOnly(startDate)){
					maxNoOfDate++;
				}
				startDate.setDate(startDate.getDate()-1);
			}
		}else if(view == 'day'){
			var count = maxNoOfDate;
			while(count){
				date.setDate(date.getDate()-1)
				while(!this.isWorkingDayOnly(date)){
					date.setDate(date.getDate()-1)
				}
				count--;
			}
			var startDate = new Date( date.toString() );
			date =  new Date(date.getFullYear(), date.getMonth(), 1);
			while(date.getTime() !== startDate.getTime()){
				if(!this.isWorkingDayOnly(startDate)){
					maxNoOfDate++;
				}
				startDate.setDate(startDate.getDate()-1);
			}
		}else if(view == 'week'){
			var count = maxNoOfDate
			while(count){
				date.setDate(date.getDate()-1)
				while(!this.isWorkingDayOnly(date)){
					date.setDate(date.getDate()-1)
				}
				count--;
			}
			var startDate = new Date( date.toString() );
			date = this.startOfWeek(date);
			while(date.getTime() !== startDate.getTime()){
				if(!this.isWorkingDayOnly(startDate)){
					maxNoOfDate++;
				}
				startDate.setDate(startDate.getDate()-1);
			}
			isWeek = true;
		}else{
			var diff = 3 - (maxNoOfDate%3);
			maxNoOfDate += diff; 
			date.setMonth( date.getMonth() - (maxNoOfDate) );
			isQuarterView = true;
		}
		var timelineHeader = this.generateTimeline( date , maxNoOfDate , view, isWeek, isQuarterView  );
		var headerEndColumn = timelineHeader.headerArray;
		headerEndColumn = headerEndColumn[headerEndColumn.length - 1];
		
		headerArray.forEach(function(item ){
			Lyte.objectUtils( item,'add','startColumn', item.startColumn + timelineHeader.timeline.length );
		});
		Lyte.arrayUtils(headerArray,'insertAt',0,timelineHeader.headerArray);
		Lyte.arrayUtils(timeline,'insertAt',0,timelineHeader.timeline);
		var index = this.removeDateSection(  headerArray.length - 1  , view , maxNoOfDate);
		var _this = this;
		$L.fastdom.mutate(function(){
			var headerElem =  $L('.lyteTimelineViewHeaderElem',_this.$node);
			var width =  leftheader.getBoundingClientRect().left - headerElem[0].getBoundingClientRect().left;
			if(_lyteUiUtils.getRTL()){
				_this.prevScroll -= width;
				scroll.scrollLeft -= width;
			}else{
				_this.prevScroll += width;
				scroll.scrollLeft += width;
			}
			var leftHead  = $L('[data-date="'+ timeline[ 0 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
			var rightHead  = $L('[data-date="'+ timeline[ timeline.length - 1 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
			
			_this.setTodayPosition();
			_this.rightIntersectionObserver(rightHead,view);
			_this.setArrowAndEventPosition(true,true);
			_this.leftIntersectionObserver(leftHead,view);
		});
	},
	updatesubHeader : function(subheader,index){
		subheader.forEach(function(item ){
			Lyte.objectUtils( item ,'add','startColumn', item.startColumn - index );
		})
		return subheader;
	},
	removeDateSection : function(removePos , view, count ){
		var timeline = this.getData('timeline');
		var headerArray = this.getData('headerArray');
		if(removePos == 0){
			var index = 0;
			var headerCount = 0;
			while(index < count){
				var firstHeader = headerArray[headerCount];
				headerCount += 1;
				index += firstHeader.endColumn;
 			}
			Lyte.arrayUtils(timeline,'removeAt',0,index);
			Lyte.arrayUtils(headerArray,'removeAt',0,headerCount );
			if(view == 'quarter'){
				var endCount = 1;
				for(var Index = 0 ; Index < headerArray.length; Index++){
					Lyte.objectUtils( headerArray[Index] ,'add','startColumn', endCount );
					endCount += headerArray[Index].endColumn;
				}
			}else{
				firstHeader = headerArray[headerCount];
				headerArray.forEach(function(item ){
					Lyte.objectUtils( item ,'add','startColumn', item.startColumn - index );
				})
			}			
		}else{
			var index = 0 ;
			var headerCount = 0;
			var timelineRemoveStartpos = timeline.length;
			while(index < count){
				var lastHeader = headerArray[removePos];
				timelineRemoveStartpos -= lastHeader.endColumn;
				index += lastHeader.endColumn;
				headerCount += 1;
				removePos = headerArray.length - headerCount;
			}
			Lyte.arrayUtils(timeline,'removeAt', timelineRemoveStartpos , index );
			Lyte.arrayUtils(headerArray,'removeAt',removePos,headerCount);
		}
		return index ;
	},
	daysInBetween : function(startdate, endDate){
		return Math.ceil((startdate.getTime() - endDate.getTime()) / (1000 * 3600 * 24));
	},
	startOfWeek : function(date){
		var weekStart = this.getData('ltPropWeekStart');
		var start_diff = date.getDay()  - weekStart  ;
		if( date.getDay() > weekStart ){
			return new Date(date.setDate(date.getDate() - (start_diff)));
		}else{
			return new Date(date.setDate(date.getDate() - ((7 + start_diff) % 7)));
		}
  	},
	getDateSection : function( timeline, date, condition , view ){
		while( condition == this.getSectionMargin( date , view )  ){
			
			if(view == 'quarter'){
				timeline.push($L.moment(new Date( date.toString() )));	
				date.setMonth(date.getMonth()+1);
			}else{
				if(this.isWorkingDayOnly(date)){
					timeline.push($L.moment(new Date( date.toString() )));	
				}
				date.setDate(date.getDate()+1);
			}
		}
		return timeline;
	},
	isWorkingDayOnly : function(date){
		var holidayList = this.getData('ltPropHolidayObject')
		if(this.getData('ltPropWorkingDay')){
			return this.findDateinHolidayList(holidayList,date) && !this.getData('ltPropNonWorkingDays').includes(date.getDay());
		}else if(holidayList){
			return this.findDateinHolidayList(holidayList,date);
		}else{
			return	true;
		}
	},
	findDateinHolidayList : function(holidayList, date){
		var flag = true;
		if(holidayList){
			var year = date.getFullYear();
			var month = date.getMonth()+1;
			var dateNumber = date.getDate();
			if(holidayList[year] && holidayList[year][month] && holidayList[year][month][dateNumber]){
				flag = false;
			}
		}
		return flag;
	},
	getSectionMargin : function( date , view ){
		if(view == 'month' || view == 'day'){
			return date.getMonth();
		}else if (view == 'week'){
			return this.findWeekoftheYear(date);
		}else if (view == 'quarter'){
			return this.findWhichQuarter(date);
		}
	},
	generateTimeline : function( date , maxNoOfDate , view ,isweek ,isQuarterView, startIndex,fromArrow ){
		var timeline = [];
		startIndex =  startIndex ? startIndex : 0;
		var index = startIndex;
		maxNoOfDate += startIndex;
		var headerArray = [];
		var headerIndex = 0;
		var condition ;
		condition = this.getSectionMargin( date , view );
		var year = date.getFullYear();
		while( index < maxNoOfDate  ){
			headerArray[headerIndex] = { month : date.getMonth(), year : date.getFullYear(), startColumn : ( index + 1 )}
			if(isweek){
				headerArray[headerIndex].week = this.findWeekoftheYear(date);
			}else if(isQuarterView){
				if(year !== date.getFullYear() ){
					year = date.getFullYear();
				}
				headerArray[headerIndex].quarter = this.findWhichQuarter(date);
			}
			timeline = this.getDateSection( timeline, date , condition , view );
			index  = startIndex + timeline.length;
			var endColumn = (index + 1) - (headerArray[headerIndex].startColumn );
			endColumn = endColumn == 0   ? 1 : endColumn;
			headerArray[headerIndex].endColumn = endColumn ;
			condition = this.getSectionMargin( date , view );
			headerIndex++;
			if( this.data.timeline[0] && $L.moment(date).format('DD-MM-YYYY') == this.data.timeline[0].format('DD-MM-YYYY') && !fromArrow){
				break;
			}
		}	
		headerArray[ headerIndex - 1 ].endColumn = ( index + 1 ) - (headerArray[ headerIndex - 1 ].startColumn);
		return {'timeline' : timeline , 'headerArray' : headerArray };
	},
	findWhichQuarter : function(date){
		return 'Q' + $L.moment(date).format('Q');
	},
	findWeekoftheYear  : function(now){
		$L.moment.setWod(this.getData('ltPropWeekStart'));
		var week = $L.moment(now).format('w');
		return 'W'+week;
	},
	findNoOfDate : function(outerDiv,ColWidth){
		var view = this.getData('ltPropView');
		if(view == 'quarter'){
			ColWidth *= 30;
		}
		return  Math.ceil(outerDiv.offsetWidth/ColWidth);
	},
	addEventForVerticalScroll: function(){
		var timelineDiv = this.$node.querySelector('div.lyteTimelineViewContentElem');
        timelineDiv.addEventListener('scroll', this.verticalScrollHandler.bind(this), {passive:true});
	},
	verticalScrollHandler : function( event ){
		this.updatePopulateObj( event.target.scrollTop );
	},
	updatePopulateObj : function( scrollTop ){
		if( scrollTop == undefined ){
			return;
		}
		var eventIndex = Math.floor(scrollTop/40);
		var populateObject = this.getData('populateObject');
		var eventEvent = this.getData('ltPropManipulatedEvent');
		var objLen = this.getData('TotalRow');
		var ind = 0;
		if(eventEvent.length < (eventIndex + objLen+1) ){
			eventIndex = eventEvent.length - objLen ;
		}
		while( ind < objLen && eventEvent.length > eventIndex){
			if(eventEvent[eventIndex]){
				Lyte.objectUtils(populateObject, 'add', 'elemt'+ind, eventEvent[eventIndex]);
			}
			eventIndex++;
			ind++;
		}	
		this.setData('prevScroll',scrollTop);
		this.dragDrop();

	},
	findMonthAndYear : function(curr_month,year,which){
		curr_month = parseInt(curr_month);
		year = parseInt(year);
		if(which == 'next'){
			if(curr_month == 12){
				return {'month' : 1, 'year' : year+1};
			}else{
				return {'month' : curr_month + 1, 'year' : year};	
			}
		}else if(which == 'prev'){
			if(curr_month == 1){
				return {'month' : 12, 'year' : year-1};
			}else{
				return  {'month' : curr_month - 1, 'year' : year}; 				
			}
		}
	},
	getCurrentMonthDays : function(month,year){
		if(this.data.ltPropWorkingDay){
			return this.findNoOfworkingDay(new Date(year, month-1, 1),new Date(year, month, 0).getDate());
		}else{
			return new Date(year, month, 0).getDate();
		}
		
	},
	setEventPosition : function(event,eventDiv){
		var timeline = this.getData('timeline').length;
		var view = this.getData('ltPropView');
		var format = this.getData('ltPropFormat');
		var start = $L.moment(event.start,format);
		var end = $L.moment(event.end,format);
		var due = $L.moment(event.dueDate,format);
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
		var scrollOffset = scroll.getBoundingClientRect();
		var startOfView = this.getData('timeline')[ 0 ];
		var endOfView = this.getData('timeline')[ timeline - 1 ];
		var subgroup = $L('.lyteTimelineViewGroupbySubgroup',this.$node)[0];
		var leftdirection = 'left';
		if(_lyteUiUtils.getRTL()){
			leftdirection = 'right';
		}
		while(!this.isWorkingDayOnly(start.getDObj())){
			start.add(1, 'date')
		}
		while( end && !this.isWorkingDayOnly(end.getDObj()) && !start.fromNow(end).past){
			end.subtract(1, 'date')
		}
		if(start.fromNow(end).past){
			end =  $L.moment(start.getDObj().toString());
		}
		prevScroll = scroll.scrollTop;
		var startDate = this.findEventPosition(start.format(format),this.data.ltPropView);
		var endDate = this.findEventPosition(end.format(format),this.data.ltPropView);
		if(event.dueDate){
			var dueDate = this.findEventPosition(event.dueDate,this.data.ltPropView);
			if(!endOfView.fromNow(due).past){
				dueDate = timeline;
			}
		}
		var dateWidth = this.getData('ltPropDateWidth')[view];
		if(!eventDiv){
			eventDiv = $L('#'+event.id,this.$node)[0];
		}
		if(!eventDiv){
			return;
		}
		var eventTag = $L('.lyteTimelineViewEvent',eventDiv)[0];
		eventTag.style[leftdirection] = '';
		eventTag.style.width = '';
		if((event.id == this.$node.resizeEvent) ){
			if(this.$node.resizeDirection == 'left'){
				var placeholder_eventTag = 	$L('.lyteTimelineViewEvent',this.$node.placeholder)[0];
				placeholder_eventTag.style.left = '';
				placeholder_eventTag.style.width = '';
				if(!endDate){
					endDate = timeline + 1;
				}
				if(!startDate){
					startDate = timeline + 1;;
				}
				
				eventDiv.style.setProperty('--lyte-timelineview-column-end', endDate);
				this.$node.placeholder.style.setProperty('--lyte-timelineview-column-end', endDate);
				eventDiv.style.setProperty('--lyte-timelineview-column-start', startDate );
				var startDate = this.findEventPosition(this.$node.currentStart.format(format),this.data.ltPropView);
				this.$node.placeholder.style.setProperty('--lyte-timelineview-column-start', startDate + 1);
			}else{
				var placeholder_eventTag = 	$L('.lyteTimelineViewEvent',this.$node.placeholder)[0];
				placeholder_eventTag.style.left = '';
				placeholder_eventTag.style.width = '';
				if(!startDate){
					startDate = 1;
				}
				if(!endDate){
					endDate = 1;
				}
				eventDiv.style.setProperty('--lyte-timelineview-column-start', startDate);
				this.$node.placeholder.style.setProperty('--lyte-timelineview-column-start', startDate);
				eventDiv.style.setProperty('--lyte-timelineview-column-end', endDate);
				var endDate = this.findEventPosition(this.$node.currentEnd.format(format),this.data.ltPropView);
				this.$node.placeholder.style.setProperty('--lyte-timelineview-column-end', endDate + 1 );
				
			}
			return;
		}
		eventDiv.style.setProperty('--lyte-timelineview-row-number', event.index );
		if(!startDate){
			if( (!endOfView.fromNow(end).past || (event.end && endDate)) && startOfView.fromNow(start).past){
				startDate = 1;
			}
		}
		if( event.end ){
			if(!endDate){
				if( startDate && !endOfView.fromNow(end).past){
					endDate = timeline;
				}
			}
			eventDiv.style.setProperty('--lyte-timelineview-column-end', endDate + 1);
		}else{
			eventDiv.style.setProperty('--lyte-timelineview-column-end', startDate + 1);
		}
		eventDiv.style.setProperty('--lyte-timelineview-column-start', startDate);
		var eventTagOffseWidth = eventTag.offsetWidth;
		var eventyeild = $L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0];
		var eventDivOffset = eventDiv.getBoundingClientRect();
		if(!startDate && !(endDate && event.end)){
			if(this.$node.draggableDiv == eventDiv){
				eventDiv.style.width = '0';
				eventDiv.style.setProperty('--lyte-timelineview-column-start', 1 );
				eventDiv.style.setProperty('--lyte-timelineview-column-end', 1);
				eventDiv.style.visibility = 'hidden';	
				if(!this.getData('ltPropGroup')){
					eventTag.style[leftdirection] = scrollOffset.left - eventDivOffset.left + 'px';
				}else{
					eventTag.style[leftdirection] = subgroup.offsetWidth +  scrollOffset.left - eventDivOffset.left + 'px';
				}
				return;
			}else{
				eventDiv.style.width = '0';
				eventDiv.style.setProperty('--lyte-timelineview-column-start', 1 );
				eventDiv.style.setProperty('--lyte-timelineview-column-end', 1);
				eventDiv.style.visibility = 'hidden';		
			}	
		}else{
			eventDiv.style.width = '';
			eventDiv.style.visibility = '';
			if(view == 'quarter'){
				var eventTagOffsetLeft = eventTag.offsetLeft;
				var dateWidth = this.getData('ltPropDateWidth').quarter;
				eventTag.style.width = '';
				if(this.getData('ltPropWorkingDay')){
					var start_Date = this.findNoOfworkingDay(start.getDObj(),parseInt(start.format('DD')));
					var end_Date = this.findNoOfworkingDay(end.getDObj(),parseInt(end.format('DD')));
					var endMonthDay = this.findNoOfworkingDay(end.getDObj(),parseInt(end.endOf('month').format('DD')));
				}else{
					var start_Date = parseInt(start.format('DD'));
					var end_Date = parseInt(end.format('DD'));	
					var endMonthDay = parseInt(end.endOf('month').format('DD'));
				}
				
				var right = 0;
				if(!startOfView.fromNow(start).past){
					right = dateWidth * ( start_Date - 1 );
					eventTag.style[leftdirection] = dateWidth * ( start_Date - 1 ) + 'px';
				}else{
					eventTag.style[leftdirection] = 0;
				}
				eventTagOffseWidth = eventTag.offsetWidth;
				eventTagOffsetLeft = eventTag.offsetLeft;
				if(event.end && endDate){
					if(_lyteUiUtils.getRTL()){
						var width = eventTagOffseWidth - right -  dateWidth * (endMonthDay - end_Date );
						eventTag.style.width =  Math.abs(width) + 'px';
					}else{
						var width = eventTagOffseWidth - eventTagOffsetLeft -  dateWidth * ( endMonthDay - end_Date);
						eventTag.style.width = Math.abs(width) + 'px';
					}
					
				}else{
					if(_lyteUiUtils.getRTL()){
						var width =  eventTagOffsetLeft + eventTagOffseWidth - eventDivOffset.width +  dateWidth * ( (start_Date+2));
						eventTag.style.width = Math.abs(width) + 'px';
					}else{
						var width = eventTagOffseWidth - eventTagOffsetLeft -  dateWidth * ( endMonthDay - (start_Date+2));
						eventTag.style.width =  Math.abs(width) + 'px';
					}
					
				}
				
			}	
			eventTagOffseWidth = eventTag.offsetWidth;
		}
		if(dueDate){
			var dueElem = $L('.lyteTimelineViewEvent .lyteTimelineViewDue',eventDiv)[0];
			dueElem.innerHTML = '';
			if(view == 'quarter'){
				var original_dueDate = due.getDObj().getDate();
				var dueDiv = $L("[data-date='"+due.startOf('month').format('DD-MM-YYYY')+"']")[0];
				if(dueDiv){
					var diff_width = (dueDiv.offsetWidth / due.endOf('month').getDObj().getDate()) * original_dueDate; 
					dueElem.style.width = dueDiv.getBoundingClientRect().left - eventTagOffset.right  + 20 + diff_width+ 'px';
				}
			}else{
				dueElem.style.width = ((dueDate - endDate) + 1) * this.getData('ltPropDateWidth')[view] + 20 + 'px';
			}
			var createNode = document.createElement('span');
			var textNode = document.createTextNode((dueDate - endDate));
			createNode.appendChild(textNode);
			dueElem.appendChild(createNode);
		}
		
		if( window.getComputedStyle(eventDiv).visibility !== 'hidden' && eventTagOffseWidth < eventyeild.offsetWidth ){
			eventDiv.classList.add('lyteTimelineViewAbsoluteEvent');
			eventyeild.style.position = 'absolute';
			eventyeild.style[leftdirection] = '100%';
			eventyeild.style.cursor = 'text';
		}else{
			eventyeild.style.position = '';
			eventyeild.style[leftdirection] = '';
			eventyeild.style.cursor = '';
		}
		if(!this.getData('ltPropGroup')){
			scroll.scrollTop = prevScroll;
		}
		if(!event.end){
			eventDiv.classList.add('lyteTimelineViewAbsoluteEvent');
			eventyeild.style.position = 'absolute';
			eventyeild.style[leftdirection] = eventTagOffseWidth + $L('.lyteTimeLineViewNoEndElem' ,eventDiv)[0].offsetWidth + 'px' ;
		}
	},
	setarrowPosition : function(event){
		var eventid = event.id;
		var eventDiv = $L('#'+event.id,this.$node)[0];
		var timeline =  this.getData('timeline');
		var view = this.getData('ltPropView');
		var format = this.getData('ltPropFormat');
		var startOfView = timeline[ 0 ];
		var endOfView =  timeline[ timeline.length - 1 ];
		var start = $L.moment( event.start ,format);
		var end = $L.moment( event.end ,format);
		while(!this.isWorkingDayOnly(start.getDObj())){
			start.add(1, 'date')
		}
		while( end && !this.isWorkingDayOnly(end.getDObj())){
			end.subtract(1, 'date')
		}
		var userDiv = $L('lyte-yield',eventDiv)[0];
		if(_lyteUiUtils.getRTL()){
			leftdirection = 'right';
		}
		if(this.$node.resizeEvent == eventDiv){
			return;
		}
		var tempStart = $L.moment(start.getDObj());
		var tempEnd = $L.moment(end.getDObj());
		if(view == 'quarter'){
			
			var startDate = $L('[data-date="'+	tempStart.startOf('month').format('DD-MM-YYYY') +'"]',this.$node)[0];
			if(event.end){
				var endDate = $L('[data-date="'+ tempEnd.startOf('month').format('DD-MM-YYYY') +'"]',this.$node)[0];
			}else{
				var endDate = undefined;
			}
		}else{
			var startDate = $L('[data-date="'+	tempStart.format('DD-MM-YYYY') +'"]',this.$node)[0];
			if(event.end){
				var endDate = $L('[data-date="'+ tempEnd.format('DD-MM-YYYY') +'"]',this.$node)[0];
			}else{
				var endDate = undefined;
			}
			
		}
		var arrowDiv = $L('[data-id="'+eventid +'"]',this.$node)[0];
		var leftArrow = $L('.lyteTimelineViewLeftArrow',arrowDiv)[0];
		var RightArrow = $L('.lyteTimelineViewRightArrow',arrowDiv)[0];
		var containmentOffset =  $L('.lyteTimelineViewContentElem',this.$node)[0].getBoundingClientRect() ;
		var eventOffset = eventDiv.getBoundingClientRect();
		var isVisible = window.getComputedStyle(eventDiv).visibility == 'hidden' ? false : true;
		var TextNode = $L('.lyteTimelineViewArrowText',arrowDiv)[0];
		var containmentLeft = containmentOffset.left;
		var containmentRight = containmentOffset.right;
		var subGroupHeader =  $L('.lyteTimelineViewGroupbySubgroup',this.$node)[0];
		var userDiv_width = userDiv.offsetWidth;
		var rightArrow_width = RightArrow.offsetWidth;
		var subGroupHeader_width = subGroupHeader ?  subGroupHeader.offsetWidth : 0;
		if(!eventDiv.classList.contains('lyteTimelineViewAbsoluteEvent')){
			if(_lyteUiUtils.getRTL()){
				if( ( containmentRight - eventOffset.left ) <= userDiv_width ){
					userDiv.classList.add('lyteTimelineViewEventAbsoluteText');
					userDiv.style.right = '';
				}else{
					userDiv.classList.remove('lyteTimelineViewEventAbsoluteText')
					if(subGroupHeader){
						userDiv.style.right = subGroupHeader_width + 'px';
					}else{
						userDiv.style.right = 20 + 'px';
						
					}
				}
			}else{
				if( (eventOffset.right - containmentLeft) <= userDiv_width ){
					userDiv.classList.add('lyteTimelineViewEventAbsoluteText')
					userDiv.style.left = '';
				}else{
					userDiv.classList.remove('lyteTimelineViewEventAbsoluteText')
					userDiv.style.left = left + 10 + 'px';
				}
			}
		}
		var arrowOffset = $L('.lyteTimelineViewEvent',eventDiv)[0].getBoundingClientRect();
		var arrowOffsetLeft;
		var arrowOffsetRight;
		var noEnddiv = $L('.lyteTimeLineViewNoEndElem',eventDiv)[0];
		var isnoEndDiv = noEnddiv ? true : false;
		var isRTL = _lyteUiUtils.getRTL();
		if(_lyteUiUtils.getRTL()){
			arrowOffsetLeft = arrowOffset.left ;
			arrowOffsetRight = arrowOffset.right;
			var noEnddiv = $L('.lyteTimeLineViewNoEndElem',eventDiv)[0];
			arrowOffsetLeft -= noEnddiv ? noEnddiv.offsetWidth : 0;
			containmentRight -=  subGroupHeader_width;
			containmentLeft += _lyteUiUtils.getScrollBarWidth();
		}else{
			arrowOffsetRight = arrowOffset.right;
			arrowOffsetLeft = arrowOffset.left; 
			var noEnddiv = $L('.lyteTimeLineViewNoEndElem',eventDiv)[0];
			arrowOffsetRight += noEnddiv ? noEnddiv.offsetWidth : 0;
			containmentLeft +=  subGroupHeader_width;
			containmentRight -= _lyteUiUtils.getScrollBarWidth();
		}
		arrowOffsetRight = event.dueDate ? $L('.lyteTimelineViewDue',eventDiv)[0].getBoundingClientRect().right : arrowOffsetRight;
		if( isVisible &&  (arrowOffsetLeft > containmentRight)  ){
			RightArrow.classList.remove('lyteTimelineViewHideArrow');
			leftArrow.classList.add('lyteTimelineViewHideArrow');
			var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
			TextNode.classList.remove('lyteTimelineViewArrowTextHide');
			if(_lyteUiUtils.getRTL()){
				$L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0].style.visibility = 'hidden';
				var right = containmentOffset.left + rightArrow_width + 20 ;
				right =  right + subGroupHeader_width;
			}
		
		}else if( isVisible && ( arrowOffsetRight <  containmentLeft ) ){
			leftArrow.classList.remove('lyteTimelineViewHideArrow');
			RightArrow.classList.add('lyteTimelineViewHideArrow');
			var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
			TextNode.classList.remove('lyteTimelineViewArrowTextHide');
			if(!_lyteUiUtils.getRTL()){
				$L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0].style.visibility = 'hidden';
				var left = containmentOffset.left - offsetLeft + subGroupHeader_width;
			}
		}else if(isVisible && (arrowOffsetLeft < containmentLeft && arrowOffsetRight >  containmentLeft ) ){
			$L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0].style.visibility = '';
			leftArrow.classList.remove('lyteTimelineViewHideArrow');
			RightArrow.classList.add('lyteTimelineViewHideArrow');
			var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
			TextNode.classList.add('lyteTimelineViewArrowTextHide');
			if(this.getData('ltPropGroup') ){
				var left = subGroupHeader.getBoundingClientRect().width + $L('.lyteTimelineViewArrowBox',arrowDiv)[0].offsetWidth ;
			}else{
				var left = $L('.lyteTimelineViewArrowBox',arrowDiv)[0].offsetWidth;
			}
			if(_lyteUiUtils.getRTL() && arrowOffsetRight >  containmentRight ){
				RightArrow.classList.remove('lyteTimelineViewHideArrow');
			}else if(!_lyteUiUtils.getRTL() && arrowOffsetRight >  containmentRight){
				RightArrow.classList.remove('lyteTimelineViewHideArrow');
			}
		}else if( isVisible &&  ((arrowOffsetRight > containmentRight))  && !isnoEndDiv){
			$L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0].style.visibility = '';
			if(!isnoEndDiv || isRTL){
				if(window.getComputedStyle(userDiv).position !== 'absolute'){
					RightArrow.classList.remove('lyteTimelineViewHideArrow');
				}else{
					if((arrowOffsetRight > containmentRight)){
						RightArrow.classList.remove('lyteTimelineViewHideArrow');
					}else{
						RightArrow.classList.add('lyteTimelineViewHideArrow');
					}
				}
			}else{
				RightArrow.classList.add('lyteTimelineViewHideArrow');
			}
			leftArrow.classList.add('lyteTimelineViewHideArrow');
			TextNode.classList.add('lyteTimelineViewArrowTextHide');
			var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
		}
		else if(!startDate && !endDate ){
			if(!event.end){
				end = start;				
			}
			if(_lyteUiUtils.getRTL()){
				if(!startOfView.fromNow(end).past){
					leftArrow.classList.remove('lyteTimelineViewHideArrow');
					RightArrow.classList.add('lyteTimelineViewHideArrow');
					TextNode.classList.remove('lyteTimelineViewArrowTextHide');
				}else if(endOfView.fromNow(start).past){
					leftArrow.classList.add('lyteTimelineViewHideArrow');
					RightArrow.classList.remove('lyteTimelineViewHideArrow');
					var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
					TextNode.classList.remove('lyteTimelineViewArrowTextHide');
					left = containmentOffset.left - offsetLeft + subGroupHeader_width;
				}
			}else{
				if(startOfView.fromNow(end).past){
					leftArrow.classList.remove('lyteTimelineViewHideArrow');
					RightArrow.classList.add('lyteTimelineViewHideArrow');
					var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
					TextNode.classList.remove('lyteTimelineViewArrowTextHide');
					var left = containmentOffset.left - offsetLeft + subGroupHeader_width;
				}else if(!endOfView.fromNow(start).past){
					leftArrow.classList.add('lyteTimelineViewHideArrow');
					RightArrow.classList.remove('lyteTimelineViewHideArrow');
					var offsetLeft = arrowDiv.offsetParent.getBoundingClientRect().left;
					TextNode.classList.remove('lyteTimelineViewArrowTextHide');
				}
			}
			$L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0].style.visibility = '';
		}else if(isVisible){
			leftArrow.classList.add('lyteTimelineViewHideArrow');
			RightArrow.classList.add('lyteTimelineViewHideArrow');
			TextNode.classList.add('lyteTimelineViewArrowTextHide');
			$L('.lyteTimelineViewEvent lyte-yield',eventDiv)[0].style.visibility = '';
		}
		if(!eventDiv.classList.contains('lyteTimelineViewAbsoluteEvent')){
			if(_lyteUiUtils.getRTL()){
				if( ( containmentRight - arrowOffsetLeft ) <= userDiv_width ){
					userDiv.classList.add('lyteTimelineViewEventAbsoluteText')
					userDiv.style.right = '';
				}else{
					userDiv.classList.remove('lyteTimelineViewEventAbsoluteText')
					userDiv.style.right = 30 + subGroupHeader_width + 'px';
				}
			}else{
				
				if( (arrowOffsetRight - containmentLeft) <= userDiv_width ){
					userDiv.classList.add('lyteTimelineViewEventAbsoluteText');
					userDiv.style.left = '';
				}else{
					userDiv.classList.remove('lyteTimelineViewEventAbsoluteText')
					userDiv.style.left = left + 10 + 'px';
				}
			}
		}

	},
	setArrowAndEventPosition : function(setArrow, setEvent){
		var group = this.getData('ltPropGroup');
		var _this = this;
		var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0].getBoundingClientRect();
		if(!group){
			var populateObject = this.getData('populateObject');
			for (const key in populateObject) {
				
				if (Object.hasOwnProperty.call(populateObject, key)) {
					const event = populateObject[key];
					// $L.fastdom.mutate(function(){
						setEvent && _this.setEventPosition(event);
						setArrow && _this.setarrowPosition(event);
					// })

				}
			}
		}else{
			var events = this.getData('ltPropGroupby');
			events.forEach(function(event,index){
				var child_events = event.children || [];
				for(var index = 0;index < child_events.length && !event.isclosed; index++){
					var eventDiv = _this.$node.querySelector('#'+child_events[index].id);
					eventDiv = eventDiv.getBoundingClientRect();
					if(eventDiv.top >= scroll.top && eventDiv.top < scroll.bottom){
						setEvent && _this.setEventPosition(child_events[index]);
						setArrow && _this.setarrowPosition(child_events[index]);
					}				
				}

			});
		}
	},
	findEventPosition : function(date,view){
		var format = this.getData('ltPropFormat');
		if(view == 'quarter'){
			var date =  $L.moment(date ,format).startOf('month').format('DD-MM-YYYY');
		}else{
			var date =  $L.moment(date ,format).format('DD-MM-YYYY');
		}
		var div = $L('[data-date="'+date+'"]',this.$node)[0];
		if(!div){
			return 0;
		}
		return parseInt(window.getComputedStyle(div).gridColumnStart);
	},
	setTodayPosition : function(){
		var today =  $L('.lyteTimelineViewToday',this.$node)[0];
		if(!today){
			return;
		}
		var startDate;
		if(this.data.ltPropView == 'quarter'){
			startDate = $L.moment(new Date()).startOf('month');
 		}else{
			startDate = $L.moment(new Date());
		}
		var CurrentDiv = this.$node.querySelector("[data-date='"+startDate.format('DD-MM-YYYY')+"']");
		var timeline = this.getData('timeline');
		var startVeiw = timeline[ 0 ];
		var endOfView = timeline[ timeline.length - 1 ];
		var todaynotinview = !this.isWorkingDayOnly(new Date());
		if(todaynotinview && !CurrentDiv && !startVeiw.fromNow(startDate).past && endOfView.fromNow(startDate).past){
			while(!this.isWorkingDayOnly(startDate.getDObj())){
				startDate.add(1,'date');
			}
			todaynotinview = true;
			CurrentDiv = this.$node.querySelector("[data-date='"+startDate.format('DD-MM-YYYY')+"']");
		}else{
			todaynotinview = false;
		}
		if(CurrentDiv){
			var dateWidth = CurrentDiv.getBoundingClientRect().width;
			var start_Date = parseInt($L.moment(new Date()).format('DD'));
			var startMonthDay = parseInt($L.moment(new Date()).endOf('month').format('DD'));
			right = (dateWidth / startMonthDay) * ( start_Date - 1 );
			var style = window.getComputedStyle(CurrentDiv);
			today.style.display = '';
			today.style.setProperty('--lyte-timelineview-today-column-start',parseInt(style.gridColumn));
			today.style.height = $L('.lyteTimelineViewContentElem',this.$node)[0].getBoundingClientRect().height - 1 - _lyteUiUtils.getScrollBarWidth() + 'px';
			var todayDiv = $L('.lyteTimelineViewTodayText',today)[0];
			var todayLineDiv = $L('.lyteTimelineViewTodayLineDiv',today)[0];
			if(this.getData('ltPropView') == 'quarter'){
				todaynotinview = !this.isWorkingDayOnly(new Date());
				todayDiv.style.left = (dateWidth / startMonthDay) * ( start_Date - 1 ) + (dateWidth / startMonthDay)/2 + 'px';
				todayLineDiv.style.left = (dateWidth / startMonthDay) * ( start_Date - 1 ) +  (dateWidth / startMonthDay)/2 + 'px';
			}else{
				todayDiv.style.left = '';
				todayLineDiv.style.left = '';
			}
			if(todaynotinview){
				today.classList.add('lyteTimelineViewTodayNotInView');
				var currDate = $L.moment(new Date());
				todayDiv.innerHTML = ' ';
				var createTextNode = document.createTextNode('Today *' + currDate.format('DD MMMM YYYY'));
				todayDiv.appendChild(createTextNode);			
			}else{
				todayDiv.innerHTML = ' ';
				var createTextNode = document.createTextNode('Today');
				todayDiv.appendChild(createTextNode);
			}
		}else{
			today.style.display = 'none';
		}
	},
	addGroupByUser : function(index){
		var userList = this.getData('ltPropGroupby');
		if(!userList[index]){
			this.isHasScroll();
			return;
		}
		Lyte.arrayUtils(this.getData('groupByData'),'push',userList[index]);
		var _this = this;
		$L.fastdom.mutate(function(){
			_this.setTodayPosition();
		})
	},
	findNoOfworkingDay : function(date,endDate){
		var startOfMonth = new Date(date.getFullYear(),date.getMonth(),1);
		var endOfMonth = new Date(date.getFullYear(),date.getMonth(),endDate);
		var days = endOfMonth.getDate();
		var weekdays = 0;
		for(var i=0; i< days; i++) {
			if(this.isWorkingDayOnly(startOfMonth)){
				weekdays++;
			}
			startOfMonth.setDate(startOfMonth.getDate()+1);
		}
		return weekdays;
	},
	HideHoverCard : function(){
		var hoverCardDiv = $L('.lyteTimelineViewHoverCardDiv',this.$node)[0];
		hoverCardDiv.classList.add('lyteTimelineViewHoverCardHide');
		$L('.lyteTimelineViewHoverCard',hoverCardDiv)[0].classList.add('lyteTimelineViewHoverCardHide');
		if($L('.lyteTimelineViewTextHighlight',this.$node)[0]){
			$L('.lyteTimelineViewTextHighlight',this.$node)[0].classList.remove('lyteTimelineViewTextHighlight');
		}
	},
	showHoverCard : function(target){
		var scrollDiv = $L('.lyteTimelineViewContentElem',this.$node)[0];
		if(!this.getData('ltPropGroup')){
			if((!this.getData('ltPropEvent') || !this.getData('ltPropEvent').length) ){
				return;
			}
		}else{
			if(!this.getData('groupByData')){
				return;
			}
		}
		var view = this.getData('ltPropView');
		var timeline = this.getData('timeline');
		var hoverCardDiv = $L('.lyteTimelineViewHoverCardDiv',this.$node)[0];
		var hoverDate;
		var width;
		var startDate;
		var endDate;
		var isMonthChild = target.closest('.lyteTimelineViewHeaderMonthElem');
		var isSecondary = target.closest('lyteTimelineViewSecondaryHeaderElem')
		var container = $L('.lyteTimelineViewContentElem',this.$node)[0];
		if(view == 'day'){
			if(target.tagName !== 'HTML' && ( target.classList.contains('lyteTimelineViewHeaderElem') || target.parentElement.classList.contains('lyteTimelineViewHeaderElem') )){
				hoverDate = target;
				width = this.data.ltPropDateWidth[this.data.ltPropView] + 'px';
				startDate = target.dataset.date;
				endDate = target.dataset.date;
				target.classList.add('lyteTimelineViewTextHighlight');
			}
		}else{
			var flag;
			if(target.tagName !== 'HTML' && ( target.classList.contains('lyteTimelineViewHeaderMonthElem') ||  isMonthChild )){
				target = isMonthChild ? isMonthChild : target;
				flag = true;
			}else if( target.tagName !== 'HTML' && target.classList.contains('lyteTimelineViewSecondaryHeaderElem') || isSecondary){
				target = isSecondary ? isSecondary : target;
				flag = true;
				target = document.elementFromPoint(target.getBoundingClientRect().left , container.getBoundingClientRect().top + 10);
				if(!target.classList.contains('lyteTimelineViewPrimaryHeaderElem')){
					target = target.closest('.lyteTimelineViewPrimaryHeaderElem');
				}
			}
			if(target && flag){
				target.classList.add('lyteTimelineViewTextHighlight');
				hoverDate = target;
				width =  target.offsetWidth + 'px';
				var startColumn = window.getComputedStyle(target);
				var endColumn = parseInt(startColumn.gridColumnEnd.split(' ')[1]);
				startColumn = parseInt(startColumn.gridColumnStart)
				startDate = timeline[startColumn - 1].format('DD-MM-YYYY');
				endDate = timeline[startColumn + endColumn - 2  ];
				if(view == 'quarter'){
					endDate = endDate.endOf('month').format('DD-MM-YYYY');
				}else{
					endDate = endDate.format('DD-MM-YYYY');
				}
			}
			
		}
		if(hoverDate){
			hoverCardDiv.classList.remove('lyteTimelineViewHoverCardHide');
			hoverCardDiv.style.top = hoverDate.getBoundingClientRect().top - hoverDate.offsetParent.getBoundingClientRect().top + 'px';
			hoverCardDiv.style.left = hoverDate.getBoundingClientRect().left - hoverDate.offsetParent.getBoundingClientRect().left + 'px';
			hoverCardDiv.style.width = width;
			hoverCardDiv.style.height = scrollDiv.getBoundingClientRect().bottom - hoverDate.getBoundingClientRect().top - parseInt(window.getComputedStyle(hoverCardDiv).borderBottom) + 'px';
			if(this.getMethods('onDateHover')){
				this.executeMethod('onDateHover',startDate,endDate);
			}
		}
	},
	getResizeDate : function(eventDiv,direction,events){
		var isRTL = _lyteUiUtils.getRTL();
		var currentDiv = this.$node.currentDiv;
		var E = $L('.lyteTimelineViewEvent',eventDiv)[0];
		var headerElem = $L('.lyteTimelineViewHeaderElem',this.$node);
		if(this.getData('ltPropView') == 'quarter'){
			if(direction == 'left'){
				var endDate = $L.moment(events.end,this.getData('ltPropFormat'));
				var startDate = $L.moment(currentDiv.dataset.date,'DD-MM-YYYY');
				var dateWidth = this.getData('ltPropDateWidth').quarter;
				if(isRTL){
					var width_diff = parseInt((currentDiv.getBoundingClientRect().right - E.getBoundingClientRect().right)/dateWidth);
				}else{
					var width_diff = parseInt((E.getBoundingClientRect().left - currentDiv.getBoundingClientRect().left)/dateWidth);
				}
				while(!this.isWorkingDayOnly(startDate.getDObj())){
					startDate.add(1,'date');
				}
				if(width_diff >=0){
					var count = width_diff;
					while(count){
						startDate.add(1,'date');
						while(!this.isWorkingDayOnly(startDate.getDObj())){
							startDate.add(1,'date');
						}
						count--;
					}
				}						
			}else{
				var startDate = $L.moment(events.start,this.getData('ltPropFormat'));
				var endDate = $L.moment(currentDiv.dataset.date,'DD-MM-YYYY');
				var dateWidth = this.getData('ltPropDateWidth').quarter;
				if(isRTL){
					var width_diff = Math.round((  currentDiv.getBoundingClientRect().right - E.getBoundingClientRect().left )/dateWidth);
				}else{
					var width_diff = Math.round(( E.getBoundingClientRect().right - currentDiv.getBoundingClientRect().left)/dateWidth);
				}
				while(!this.isWorkingDayOnly(endDate.getDObj())){
					endDate.add(1,'date');
				}
				if(width_diff){
					var count = width_diff - 1;
					while(count){
						while(!this.isWorkingDayOnly(endDate.getDObj())){
							endDate.add(1,'date');
						}
						endDate.add(1,'date');
						count--;
					}
				}
			}
		}else{		
			if(direction == 'left' ){
				var startDate = parseInt(window.getComputedStyle(eventDiv).gridColumnStart);
				if(startDate){
					startDate = $L.moment(headerElem[startDate-1].dataset.date,'DD-MM-YYYY');
				}
				endDate = this.$node.currentEnd;
			}else if(direction == 'right'){
				var endDate = parseInt(window.getComputedStyle(eventDiv).gridColumnEnd);
				if(endDate){	
					endDate = $L.moment(headerElem[endDate-2].dataset.date,'DD-MM-YYYY');
				}
				startDate = this.$node.currentStart;
			}
		}
		return { 'startDate' : startDate , 'endDate' : endDate };
	},
	callonArrowTextClick : function(eventdata){
		if(this.getMethods('onTextArrowClick')){
			this.executeMethod('onTextArrowClick',eventdata)
		}
	},
	updateCurrentEnd : function(eventDiv,value,direction,eventData){
		var end = parseInt(window.getComputedStyle(eventDiv).gridColumnEnd);
		var eventTag = 	$L('.lyteTimelineViewEvent',eventDiv)[0];
		var prevLeft_pos = eventTag.getBoundingClientRect().left;
		var prev_width = eventTag.getBoundingClientRect().right;
		eventTag.style.left = '';
		eventTag.style.width = '';
		eventDiv.style.setProperty('--lyte-timelineview-column-end',end + value);
		this.$node.currentEnd.add(value,'date');
		eventTag.style.left = prevLeft_pos -  eventDiv.getBoundingClientRect().left + 'px';
		eventTag.style.width = prev_width - prevLeft_pos + 'px';
		while(!this.isWorkingDayOnly(this.$node.currentEnd.getDObj())){
			if(value > 0){
				this.$node.currentEnd.add(1, 'date');
			}else{
				this.$node.currentEnd.subtract(1, 'date');
			}
			
		}
		var DateObj = this.getResizeDate(eventDiv,direction,eventData);
		if(this.getMethods('onResizeDrag')){
			this.executeMethod('onResizeDrag',DateObj.startDate,DateObj.endDate,eventData,direction,eventDiv)
		}
		
	},
	updateCurrentStart : function(eventDiv,value,direction,eventData){
		var start = parseInt(window.getComputedStyle(eventDiv).gridColumnStart);
		var eventTag = 	$L('.lyteTimelineViewEvent',eventDiv)[0];
		var prevLeft_pos = eventTag.getBoundingClientRect().left;
		var prev_width = eventTag.getBoundingClientRect().right;
		eventTag.style.left = '';
		eventTag.style.width = '';
		eventDiv.style.setProperty('--lyte-timelineview-column-start', start + value);
		this.$node.currentStart.add(value,'date');
		eventTag.style.left = prevLeft_pos -  eventDiv.getBoundingClientRect().left + 'px';
		eventTag.style.width = prev_width - prevLeft_pos + 'px';
		while(!this.isWorkingDayOnly(this.$node.currentStart.getDObj())){
			if( value < 0 ){
				this.$node.currentStart.subtract(1, 'date')
			}else{
				this.$node.currentStart.add(1, 'date')
			}
		}
		var DateObj = this.getResizeDate(eventDiv,direction,eventData);
		if(this.getMethods('onResizeDrag')){
			this.executeMethod('onResizeDrag',DateObj.startDate,DateObj.endDate,eventData,direction,eventDiv)
		}
	},
	DateDivLeftGreaterthanEventTagLeft : function(currentDiv,EventTag,date,view){
		if(view == 'quarter'){
			date = date ? date : 0;
			var width = date * this.getData('ltPropDateWidth')[view];
			return (currentDiv.getBoundingClientRect().left + width) > EventTag.getBoundingClientRect().left;
		}else{
			return currentDiv.getBoundingClientRect().left > EventTag.getBoundingClientRect().left;
		}
		
	},
	DateDivRightLessthanEventTagLeft : function(currentDiv,EventTag,date,view){
		if(view == 'quarter'){
			date = date ? date : 0;
			var width = date * this.getData('ltPropDateWidth')[view];
			return (currentDiv.getBoundingClientRect().left + width) > EventTag.getBoundingClientRect().right;
		}else{
			return currentDiv.getBoundingClientRect().right < EventTag.getBoundingClientRect().left;
		}
	},
	DateDivRightLessthanEventTagRight : function(currentDiv,EventTag,date,view){
		if(view == 'quarter'){
			date = date ? date : 0;
			var width = date * this.getData('ltPropDateWidth')[view];
			return (currentDiv.getBoundingClientRect().left + width) < EventTag.getBoundingClientRect().right;
		}else{
			return currentDiv.getBoundingClientRect().right < EventTag.getBoundingClientRect().right;
		}
	},
	DateDivLeftGreaterthanEventTagRight : function(currentDiv,EventTag,date,view){
		if(view == 'quarter'){
			date = date ? date : 0;
			var width = date * this.getData('ltPropDateWidth')[view];
			return (currentDiv.getBoundingClientRect().left + width) > EventTag.getBoundingClientRect().right
		}else{
			return currentDiv.getBoundingClientRect().left > EventTag.getBoundingClientRect().right;
		}
	
	},
	DateDivLeftLessthanEventTagLeft : function(currentDiv,EventTag,date,view){
		if(view == 'quarter'){
			var width = date * this.getData('ltPropDateWidth')[view];
			return (currentDiv.getBoundingClientRect().left + width) < EventTag.getBoundingClientRect().left;
		}else{
			return currentDiv.getBoundingClientRect().left < EventTag.getBoundingClientRect().left;
		}
	},
	evnetResizeCondition : function(event,E,direction,view,minWidth,placeholder,eventDiv,eventTag,color,eventData,isRTL,prevClientX,clientX){
        var eventDivOffset = eventTag.getBoundingClientRect();
        var placeholderoffSet = placeholder.getBoundingClientRect();
        if(eventDivOffset.left > placeholderoffSet.left || eventDivOffset.right < placeholderoffSet.right){
            E.style.backgroundColor = color;
            placeholder.style.zIndex = '';
            $L('.lyteTimelineViewEvent',eventDiv)[0].style.backgroundColor = '';
        }else{
            E.style.backgroundColor = '';
            placeholder.style.zIndex = 6;
            $L('.lyteTimelineViewEvent',eventDiv)[0].style.backgroundColor = color;
        }
        if(direction == 'right'){
            if(view == 'quarter'){
                var date = this.$node.currentEnd.get('date');
                var currentDiv = $L( '[data-date="'+ this.$node.currentEnd.startOf('month').format('DD-MM-YYYY') + '"]', this.$node )[0];
            }else{
                var currentDiv = $L( '[data-date="'+ this.$node.currentEnd.format('DD-MM-YYYY') + '"]', this.$node )[0];
            }
            if(isRTL){
                E.style.left = E.offsetLeft  + (clientX - prevClientX)  + 'px'; 
                E.style.width =  E.offsetWidth + (prevClientX - clientX )  + 'px'; 
                if( this.DateDivLeftGreaterthanEventTagLeft(currentDiv,E,date,view) ){
                    this.updateCurrentEnd(placeholder,1,direction,eventData);
                }else if( this.DateDivRightLessthanEventTagLeft(currentDiv,E,date,view) ){
                    this.updateCurrentEnd(placeholder,-1,direction,eventData);
                }
            }else{
                E.style.width = E.offsetWidth + (clientX - prevClientX)  + 'px'; 
                if( this.DateDivRightLessthanEventTagRight(currentDiv,E,date,view) ){
                    this.updateCurrentEnd(placeholder,1,direction,eventData);
                }else if( this.DateDivLeftGreaterthanEventTagRight(currentDiv,E,date,view) ){
                    this.updateCurrentEnd(placeholder,-1,direction,eventData);
                }
            }
        }else if(direction == 'left'){
            if(view == 'quarter'){
                var date = this.$node.currentStart.get('date');
                var currentDiv = $L( '[data-date="'+ this.$node.currentStart.startOf('month').format('DD-MM-YYYY') + '"]', this.$node )[0];
            }else{
                var currentDiv = $L( '[data-date="'+ this.$node.currentStart.format('DD-MM-YYYY') + '"]', this.$node )[0];
            }
            if(isRTL){
                E.style.width = E.offsetWidth + (  clientX - prevClientX )  + 'px'; 
                if( this.DateDivRightLessthanEventTagRight(currentDiv,E,date,view) ){
                    this.updateCurrentStart(placeholder,-1,direction,eventData);
                }else if( this.DateDivLeftGreaterthanEventTagRight(currentDiv,E,date,view) ){
                    this.updateCurrentStart(placeholder,1,direction,eventData);
                }
            }else{
                if((E.offsetWidth + ( prevClientX - clientX )) < minWidth){
                    return;
                }
                E.style.width = E.offsetWidth + ( prevClientX - clientX )  + 'px'; 
                E.style.left = E.offsetLeft + ( clientX - prevClientX )  + 'px'; 
                if( this.DateDivLeftGreaterthanEventTagLeft(currentDiv,E,date,view) ){
                    this.updateCurrentStart(placeholder,-1,direction,eventData);
                }else if( this.DateDivLeftLessthanEventTagLeft(currentDiv,E,date,view) ){
                    this.updateCurrentStart(placeholder,1,direction,eventData);
                }
            }
        }
        this.$node.currentDiv  = currentDiv;
       
    },
    mouseMoveEvent : function(event,direction,placeholder,eventData,eventDiv,eventTag,color,minWidth){
        event.preventDefault();
        var isRTL = _lyteUiUtils.getRTL();
        var view = this.getData('ltPropView');
        var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
        var Subheader = $L('.lyteTimelineViewGroupbySubgroup',this.$node)[0];
        var scrollLeft = Subheader ? (Subheader.offsetWidth + scroll.getBoundingClientRect().left) : (scroll.getBoundingClientRect().left);
        var scrollRight = Subheader ? ( scroll.getBoundingClientRect().right - Subheader.offsetWidth ) : (scroll.getBoundingClientRect().right);
        var E = $L('.lyteTimelineViewEvent',placeholder)[0];
        this.evnetResizeCondition(event,E,direction,view,minWidth,placeholder,eventDiv,eventTag,color,eventData,isRTL,this.$node._prevClientX,event.clientX);
        var scrollAnimation = function(event,scrollRight,scrollLeft,scroll){
			var prevScroll;
            if(event.clientX > (scrollRight - 50)){
				prevScroll = scroll.scrollLeft;
                scroll.scrollLeft += 10;
				this.evnetResizeCondition(event,E,direction,view,minWidth,placeholder,eventDiv,eventTag,color,eventData,isRTL,prevScroll,scroll.scrollLeft);
            }else if( event.clientX < ( scrollLeft + 50 )){
				prevScroll = scroll.scrollLeft;
                scroll.scrollLeft -= 10;
				this.evnetResizeCondition(event,E,direction,view,minWidth,placeholder,eventDiv,eventTag,color,eventData,isRTL,prevScroll,scroll.scrollLeft);
            }
			else{
                cancelAnimationFrame(this.animationFrame);
                return;
            }               
            this.animationFrame = window.requestAnimationFrame(scrollAnimation.bind(this,event,scrollRight,scrollLeft,scroll))
        }
        if(this.animationFrame){
            cancelAnimationFrame(this.animationFrame);
        }
		this.$node._prevClientX = event.clientX;
		this.animationFrame = window.requestAnimationFrame(scrollAnimation.bind(this,event,scrollRight,scrollLeft,scroll))
        
    },
	actions : {
		toggleAccordion : function(event,accordionHead,group){
			var accordion = accordionHead.closest('.lyteTimelineViewGroupbyAccordion');
			var accordionBody = $L('.lyteTimelineViewGroupbyAccordionBody',accordion)[0];
			var contianer = $L('.lyteTimelineViewContentElem',this.$node)[0];
			var maxHeight = this.getData('ltPropMaxHeight');
			var today =  $L('.lyteTimelineViewToday',this.$node)[0];
			var _this = this;
			if(!accordion.classList.contains('lyteTimelineViewHideAccordion')){
				var leftPanel = $L('.lyteTimelineViewGroupbySubgroup',accordionBody)[0].getBoundingClientRect();
				var todayOffset = $L('.lyteTimelineViewTodayLineDiv',today)[0].getBoundingClientRect();
				if(todayOffset.left < leftPanel.right && todayOffset.left > leftPanel.left){
					today.style.display = 'none';
				}else if(todayOffset.left > leftPanel.left && todayOffset.right < leftPanel.right){
					today.style.display = 'none';
				}
				contianer.scrollTop -=  accordionBody.offsetHeight;
				accordionBody.style.height = 0  + 'px';
				today.style.height = contianer.offsetHeight +'px';
				this.isHasScroll();
				group.isclosed = true;
				if(this.getMethods('onGroupClose')){
					this.executeMethod('onGroupClose',group,this.$node);
				}
				accordion.classList.add('lyteTimelineViewHideAccordion');
				$L(accordionBody).one('transitionend',function(){
					today.style.display = '';
					var container =  $L('.lyteTimelineViewGroupbyContainer',this.$node)[0];
					if(container.offsetHeight < maxHeight){
						_this.addGroupByUser(_this.data.groupByData.length);
					}
					_this.setTodayPosition();
				})
			}else{
				isloadmore = group.loadmore ? 1 : 0;
				accordion.classList.remove('lyteTimelineViewHideAccordion');
				if(group.norecordfound){
					accordionBody.style.height = 30 + 'px';
				}else{
					accordionBody.style.height = (group.rowCount ) * 30 + (group.rowCount - 1 ) * 10 + 'px';
				}
				group.isclosed = false;				
				if(this.getMethods('onGroupOpen')){
					this.executeMethod('onGroupOpen',group,this.$node);
				}
				if(group.children && group.children.length){
					group.children.forEach(function(event){
						_this.setEventPosition(event);
						_this.setarrowPosition(event);
					})
				}				
				$L(accordionBody).one('transitionend',function(){
					_this.setArrowAndEventPosition(true,false);
					_this.setTodayPosition();
					_this.isHasScroll();
				})
				_this.setTodayPosition();
			}
		},
		loadmore : function(event,key,loadIcon){
			var promise;
			var parent = loadIcon.closest('.lyteTimelineViewGroupbyAccordionBody');
			var loading_icon = $L('.lyteTimelineViewLoading',parent)[0];
			loading_icon.classList.remove('lyteTimelineViewHideLoadmore');
			var _this = this;
			var loader = $L('lyte-loader',parent)[0]
			if(!this.getData('ltPropLoaderYield')){
				loader.setData('ltPropShow',true); 
			}
			loadIcon.style.display = 'none';
			if(this.getMethods('onLoadMore')){
				promise = this.executeMethod('onLoadMore',key,this.$node);
			}
			if(promise && promise.then){
				promise.then(function(value){
					loadIcon.style.display = '';
					loading_icon.classList.add('lyteTimelineViewHideLoadmore');
					if(!_this.getData('ltPropLoaderYield')){
						loader.setData('ltPropShow',false); 
					}
				})
			}else if(promise !== false){
				loadIcon.style.display = '';
				loading_icon.classList.add('lyteTimelineViewHideLoadmore');
				if(!this.getData('ltPropLoaderYield')){
					loader.setData('ltPropShow',false); 
				}
			}else{
				loadIcon.remove();
				loading_icon.classList.add('lyteTimelineViewHideLoadmore');
			}
		},
		onarrowclick : function(eve,curr_event,dir,group){
			var id = curr_event.id;
			var isRTL = _lyteUiUtils.getRTL();
            var arrow = eve.target.classList.contains('.lyteTimelineViewEventArrow') ? eve.target : eve.target.closest('.lyteTimelineViewEventArrow');
			var text = $L('.lyteTimelineViewArrowText',arrow)[0];
            if(group){
                var groupArr = this.getData('ltPropGroupby');
                var index = this.groupIndex(group);
                var events = groupArr[index].children;
            }else{
                var events = this.getData('ltPropManipulatedEvent');
            }
            var curr_event = $u.findWhere(events,{'id':id});
            var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
			scroll.style.scrollBehavior = '';
            var view = this.getData('ltPropView');
            var format = this.getData('ltPropFormat')
            var MoveToDate;
            var scrolloffsetLeft = scroll.getBoundingClientRect().left;
			var scrolloffsetRight = scroll.getBoundingClientRect().right;
			var currDate;
			if(isRTL && this.getData('ltPropGroup')){
				scrolloffsetRight -= $L('.lyteTimelineViewGroupbySubgroup',this.$node)[0].offsetWidth; 
			}
            if(this.getData('ltPropGroup') && !_lyteUiUtils.getRTL()){
                scrolloffsetLeft +=  $L('.lyteTimelineViewGroupbySubgroup',this.$node)[0].offsetWidth;
            }
			var event = $L('#'+id,this.$node);
			var user_div = $L('lyte-yield',event[0])[0];
			var direction_changed;
			if(dir == 'right' && !text.classList.contains('lyteTimelineViewArrowTextHide') && !isRTL){
				dir = 'left';
				direction_changed = true;
			}else if(dir == 'left' && !text.classList.contains('lyteTimelineViewArrowTextHide') && isRTL){
				dir = 'right';
				direction_changed = true;
			}
            if(dir == 'left'){
				if(isRTL){
					if(curr_event.end){
						MoveToDate = 'end';
					}else{
						MoveToDate = 'start';
					}
				}else{
					MoveToDate = 'start';
				}
               
            }else{
				if(isRTL){
					MoveToDate = 'start';
				}else{
					if(curr_event.end){
						MoveToDate = 'end';
					}else{
						MoveToDate = 'start';
					}
				}
            }
			
            if(view == 'quarter'){
				MoveToDate = curr_event[MoveToDate];
				currDate = $L.moment(MoveToDate,format);
                var eventDiv = $L('[data-date="'+currDate.startOf('month').format('DD-MM-YYYY')+'"]',this.$node);
            }else{
				if(MoveToDate == 'start'){
					MoveToDate = curr_event[MoveToDate];
					currDate = $L.moment(MoveToDate,format);
					while(!this.isWorkingDayOnly(currDate.getDObj())){
						currDate.add(1, 'date')
					}
				}else{
					MoveToDate = curr_event[MoveToDate];
					currDate = $L.moment(MoveToDate,format);
					while(!this.isWorkingDayOnly(currDate.getDObj())){
						currDate.subtract(1, 'date')
					}
				}
                var eventDiv = $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',this.$node);
            }


			var flag = true;
            if(eventDiv.length){
				
				var EventTag = $L('.lyteTimelineViewEvent',event[0])[0];
				var scrollLeft = 0;
				var maxScrollWidth = scroll.scrollWidth - scroll.clientWidth;;
                if(dir == 'left'){
					if(_lyteUiUtils.getRTL()){
						if( window.getComputedStyle(user_div).position === 'absolute' ){
							scrollLeft += user_div.getBoundingClientRect().left - scrolloffsetLeft - 20;
						}else{
							scrollLeft -=  scrolloffsetLeft - EventTag.getBoundingClientRect().left + 20 ;
						}
					}else{
						if( EventTag.getBoundingClientRect().left > scrolloffsetLeft){
							scrollLeft += EventTag.getBoundingClientRect().left - scrolloffsetLeft - 20;
						}else{
							scrollLeft -=  scrolloffsetLeft - EventTag.getBoundingClientRect().left + 20 ;
						}
					}
				}else{
					if( window.getComputedStyle(user_div).position !== 'absolute' ){
						scrollLeft += (EventTag.getBoundingClientRect().right ) - scrolloffsetRight + 20;
					}else{
                    	scrollLeft += (EventTag.getBoundingClientRect().right ) - scrolloffsetRight + 20;
					}
                }
				var diff = 1;
				if(isRTL){
					diff = -1;
				}
				if(maxScrollWidth > ( diff * (scroll.scrollLeft + scrollLeft)) && (diff * (scroll.scrollLeft + scrollLeft)) > 0){
					flag = false;
					scroll.style.scrollBehavior = 'smooth';
					setTimeout(function(){
						scroll.scrollLeft += scrollLeft;
					})					
					this.setArrowAndEventPosition(false,true);					
				}
            }
			if(flag){	
				scroll.style.scrollBehavior = '';
				if(dir == 'left'){
					if(direction_changed){
						scroll.scrollLeft = scroll.scrollWidth * (1/4);
					}else{
						scroll.scrollLeft = scroll.scrollWidth * (3/4);
					}
				}else{
					scroll.scrollLeft = scroll.scrollWidth * (1/4);
				}
				if(view == 'quarter'){
                	this.setTimeline(currDate.startOf('month').getDObj(),true);
				}else{
					this.setTimeline(currDate.getDObj(),true);
				}

                var _this = this;
				
                setTimeout(function(){
					var left = 0;
					var currentDate;
					var scrollLeft = 0;
					if(view == 'quarter'){
						var start = $L.moment(curr_event.start,_this.data.ltPropFormat);
						while(!_this.isWorkingDayOnly(start.getDObj())){
							start.add(1, 'date')
						}
						var startDate = parseInt(start.format('DD'));
						var dateWidth = _this.getData('ltPropDateWidth')[view];
						if(startDate){
							var count = startDate;
							while(count > 0){
								while(!_this.isWorkingDayOnly(start.getDObj())){
									start.subtract(1, 'date');
									count--;
								}
								start.subtract(1, 'date');
								left += dateWidth;
								count--;
							}
						}
						currentDate = $L('[data-date="'+currDate.startOf('month').format('DD-MM-YYYY')+'"]',this.$node)[0];
					}else{	
						currentDate = $L('[data-date="'+currDate.format('DD-MM-YYYY')+'"]',this.$node)[0];
					}
					
                    if(dir == 'left'){
						if(isRTL){
							left = 0;
						}
                        if( currentDate.getBoundingClientRect().left > scrolloffsetLeft){
                            scrollLeft += currentDate.getBoundingClientRect().left + left - scrolloffsetLeft - 30;
                        }else{
                            scrollLeft -=  scrolloffsetLeft - currentDate.getBoundingClientRect().left - left + 30 ;
                        }
                    }else{
                        var addWidth = 0;
                        var user_div = $L('lyte-yield',event[0])[0];
                        if(!curr_event.end){
                            addWidth = user_div.offsetWidth;
                        }
						if(!isRTL){
							left = 0;
						}
                        if( currentDate.getBoundingClientRect().right < scrolloffsetRight){
                            scrollLeft -= scrolloffsetRight - (currentDate.getBoundingClientRect().right + addWidth) + left - 30;
                        }else{
                            scrollLeft += (currentDate.getBoundingClientRect().right + addWidth) - scrolloffsetRight - left  + 30 ;
                        }
                        
                    }
					scroll.style.scrollBehavior = 'smooth';
					setTimeout(function(){
						scroll.scrollLeft += scrollLeft;
					})
					_this.setArrowAndEventPosition(true,true);
                    var timeline = _this.getData('timeline');
                    var leftHead  = $L('[data-date="'+ timeline[ 0 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
                    var rightHead  = $L('[data-date="'+ timeline[ timeline.length - 1 ].format('DD-MM-YYYY') +'"]',_this.$node)[0];
                    _this.rightIntersectionObserver(rightHead,view);
                    _this.leftIntersectionObserver(leftHead,view);
                },10)
            }   
                
        },
		onTextclick : function(event,eventData){
			this.callonArrowTextClick(eventData);
		},
		onmousedownEvent : function(event,direction,eventDiv,events,group){
			event.preventDefault();
			event.stopPropagation();
			this.$node._prevClientX = event.clientX;
			eventDiv = eventDiv.closest('.lyteTimelineViewEventDiv');
			var scroll = $L('.lyteTimelineViewContentElem',this.$node)[0];
			var eventTag = $L('.lyteTimelineViewEvent',eventDiv)[0];
			var placeholder = eventDiv.cloneNode();
			var placeholderEventTag;
			if(eventDiv.classList.contains('lyteTimelineViewAbsoluteEvent')){
				placeholderEventTag = eventTag.cloneNode();
			}else{
				placeholderEventTag = eventTag.cloneNode(true);
			}
			var headerElem = $L('.lyteTimelineViewHeaderElem',this.$node);
			var colorManipulator;
			if(events.color_code){
				colorManipulator = $L.colorManipulator(events.color_code,'hex');
				if(colorManipulator.findhsl()[2] < 6){
					colorManipulator = $L.colorManipulator('#000');
				}
			}else{
				colorManipulator = $L.colorManipulator(window.getComputedStyle(eventTag).backgroundColor);
			}
			scroll.style.scrollBehavior = '';
			this.$node.resize  = true;
			this.$node.resizeEvent = events.id;
			
			this.$node.resizeDirection = direction;
			this.$node.style.cursor = 'ew-resize';	
			eventDiv.style.zIndex = 5;
			if(direction == 'left' && !eventDiv.classList.contains('lyteTimelineViewAbsoluteEvent')){
				eventTag.style.color = 'transparent';
			}
			placeholder.appendChild(placeholderEventTag);
			placeholder.style.zIndex = 6;
			placeholderEventTag.classList.add('lyteTimelineViewOnResize');
			if(this.getData('ltPropGroup')){
				
				var groupDiv = $L("[group='"+group.systemValue+"'] .lyteTimelineViewGroupbyAccordionBody",this.$node)[0];
				groupDiv.appendChild(placeholder);
			}else{
				scroll.appendChild(placeholder);
			}
			
			this.$node.placeholder = placeholder;
			if(this.getData('ltPropView') == 'quarter'){
				if(direction == 'left'){
					var startDate = parseInt(window.getComputedStyle(eventDiv).gridColumnStart);
					this.$node.currentDiv = headerElem[startDate - 1];
				}else{
					var startDate = parseInt(window.getComputedStyle(eventDiv).gridColumnStart);
					var endDate = parseInt(window.getComputedStyle(eventDiv).gridColumnEnd);
					this.$node.currentDiv = headerElem[endDate - startDate - 1];
				}
			}
			this.$node.currentEnd =  $L.moment(events.end,this.getData('ltPropFormat'));
			this.$node.currentStart =  $L.moment(events.start,this.getData('ltPropFormat'));
			this.$node.classList.add('lyteTimelineViewOnEventResize');
			if(this.getData('ltPropView') !== 'quarter'){
				while(!this.isWorkingDayOnly(this.$node.currentStart.getDObj())){
					this.$node.currentStart.add(1, 'date')
				}
				while(!this.isWorkingDayOnly(this.$node.currentEnd.getDObj())){
					this.$node.currentEnd.subtract(1, 'date')
				}
			}
			var _this = this;
			this.$node._prevClientX = event.clientX;
			if(this.getMethods('onResizeStart')){
				_this.executeMethod('onResizeStart',events,direction,group,placeholder);
			}
			placeholderEventTag.style.left = eventTag.getBoundingClientRect().left - eventDiv.getBoundingClientRect().left + 'px';
			placeholderEventTag.style.width = eventTag.offsetWidth + 'px';
			placeholderEventTag.style.right = '';
			var mouseMoveEvent = function(event){
				_this.mouseMoveEvent(event,direction,placeholder,events,eventDiv,eventTag,colorManipulator.findAccentColor({toneType:'lighten', tonePercent : '50'}),this.getData('ltPropDateWidth')[this.getData('ltPropView')])
			};
			this.$node.addEventListener("mousemove",mouseMoveEvent,event);
			var mouseUpFunc = function(){
				_this.$node.resize  = false;
				_this.$node.resizeEvent = null;
				_this.$node.style.cursor = '';
				_this.$node.placeholder = null;
				_this.$node.resizeDirection = null;
				if(_this.animationFrame){
					cancelAnimationFrame(_this.animationFrame);
				}
				var eventbar = $L('.lyteTimelineViewEvent',eventDiv)[0];
				eventbar.classList.remove('lyteTimelineViewOnResize');
				$L('.lyteTimelineViewContentElem',this.$node)[0].style.cursor = '';
				eventbar.style.cursor = '';
				eventDiv.style.setProperty('--lyte-timelineview-column-start',placeholder.style.getPropertyValue('--lyte-timelineview-column-start'));
				eventDiv.style.setProperty('--lyte-timelineview-column-end',placeholder.style.getPropertyValue('--lyte-timelineview-column-end'));
				if(this.getData('ltPropView') == 'quarter'){
					eventbar.style.left = placeholderEventTag.offsetLeft + 'px';
					eventbar.style.width = placeholderEventTag.offsetWidth + 'px';
				}
				eventDiv.style.zIndex = '';
				eventbar.style.backgroundColor = '';
				eventTag.style.color = '';
				_this.$node.classList.remove('lyteTimelineViewOnEventResize');
				var DateObj = _this.getResizeDate(eventDiv,direction,events);
				var startDate = DateObj.startDate;
				var endDate = DateObj.endDate;
				var returnVal ;
				if(_this.getMethods('onResizeStop')){
					returnVal = _this.executeMethod('onResizeStop',startDate,endDate,events,direction,group,eventDiv);
				}
				if(returnVal == false){
					_this.setArrowAndEventPosition(false,true);
				}
				_this.$node.removeEventListener("mousemove",mouseMoveEvent);
				_this.$node.removeEventListener("mouseup",mouseUpFunc);
				placeholder.remove();
			}
			this.$node.addEventListener("mouseup",mouseUpFunc);
		},
		onArrowhover : function(event,item,elem){
			if(this.getMethods('onArrowHover')){
				var title = this.executeMethod('onArrowHover',item,this.getData('ltPropFormat'),elem);
			}
			title = title ? title : '';
			elem.setAttribute('lt-Prop-title',title);
		},
		onEventHover : function(event,item,elem){
			if(this.$node.resizeEvent){
				return;
			}
			var target = event.target.tagName == 'LYTE-YIELD' ? event.target : event.target.closest('lyte-yield');
			if(target){
				if(window.getComputedStyle(target).position !== 'absolute'){
					target = target.closest('.lyteTimelineViewEvent');
					target.classList.add('lyteTimelineViewShowResizeHandles');
				}else{
					$L('.lyteTimelineViewShowResizeHandles',this.$node).removeClass('lyteTimelineViewShowResizeHandles');
				}	
			}else{
				target = event.target.classList.contains('.lyteTimelineViewEvent') ? event.target : event.target.closest('.lyteTimelineViewEvent');
				if(target){
					target.classList.add('lyteTimelineViewShowResizeHandles');
				}
			}
			if(this.getMethods('onEventHover') && target){
				var title = this.executeMethod('onEventHover',item,this.getData('ltPropFormat'));
			}
			title = title ? title : '';
			elem.setAttribute('lt-Prop-title',title);
		},
		onEventOut : function(event,item,elem){
			$L('.lyteTimelineViewShowResizeHandles',this.$node).removeClass('lyteTimelineViewShowResizeHandles');
		},
		onDateHover : function(event,DateDiv,data){
			var target = event.target;
			this.showHoverCard(target,DateDiv,data);
			
		},
		onDateMouseOut : function(){
			this.HideHoverCard();
		}

	},
	methods : {
		// Functions which can be used as callback in the component.
	}
});
Lyte.Component.registerHelper("lyteUiTimelineViewGetMonth", function(date,months){
	var curr_month;
	if(typeof date == 'number'){
		curr_month = months[date];
	}else{
		curr_month = months[date.getDObj().getMonth()];
	}
	var i18n = _lyteUiUtils.i18n(curr_month);
	if(i18n){
		return i18n;
	}
	return curr_month;
})
Lyte.Component.registerHelper("lyteUiTimelineViewGetDay",function( date , view){
	if(view == 'day'){
		var weekDay = _lyteUiUtils.i18n(date.format('ddd'));
		if(weekDay){
			return weekDay + ' ' + date.format('D');
		}
		return date.format('ddd D');
	}else{
		return date.format('D');
	}
	
});
Lyte.Component.registerHelper("lyteUiTimelineViewCss",function(event,eventDiv,timeline,view){
	$L.fastdom.mutate(function(){
		var timeline = eventDiv.closest('lyte-timeline-view');
		if(timeline){
			timeline.component.setEventPosition(event,eventDiv);
			timeline.component.setarrowPosition(event,eventDiv);
		}
	})		
});
Lyte.Component.registerHelper('lyteUiTimelineViewColorCode',function(colorCode,elem){
	if(colorCode){
		var colorManipulator = $L.colorManipulator(colorCode);
		var tone = colorManipulator.findhsl()[2];
		if(tone < 6){
			colorManipulator = $L.colorManipulator('#000');
		}
		var returnVal = '--lyte-timelineview-eventbg:' + colorCode +';';
		if(!colorManipulator.isDark()){
			var color = colorManipulator.findAccentColor({toneType:'draken', tonePercent : '50'});
			returnVal  = returnVal +' --lyte-timelineview-resize-color:' + color + ';' + '--lyte-timelineview-event-text-color: #313949; --lyte-timelineview-event-outline-color:'+ color;
		}else{
			returnVal  = returnVal +' --lyte-timelineview-resize-color:' + colorManipulator.findAccentColor({toneType:'lighten', tonePercent : '50'}) + '; ' + '--lyte-timelineview-event-text-color: #fff; --lyte-timelineview-event-outline-color:' + colorCode ;
		}
		return returnVal;
	}
})
Lyte.Component.registerHelper('lyteUiTimelineViewFindWeekend',function(date,view){
	if(view == 'day' ){
		var date = date.getDObj();
		if(date.getDay() == 6 || date.getDay() == 0){
			return 'lyteTimelineViewWeekEnd';
		}
	}
})
Lyte.Component.registerHelper("lyteUiTimelineViewRowCount",function(eventArray,height){
	if( height && !eventArray.length || eventArray.length < parseInt((height/40) - 2)){
		return parseInt( (height/40) - 1 ) ;
	}
	return eventArray.length+1;
})
Lyte.Component.registerHelper("lyteUiTimelineViewAccordionClosed",function(group,accordion){
	if(group.isclosed){
		return 'lyteTimelineViewHideAccordion';
	}
});
Lyte.Component.registerHelper("lyteUiTimelineViewGetViewClass",function(view){

	return 'lyteTimelineView'+view.charAt(0).toUpperCase() + view.slice(1) +'wise';
});
Lyte.Component.registerHelper("lyteUiTimelineViewGridCol",function(date,elem,view){
	$L.fastdom.mutate(function(){
		var timeline = elem.closest('lyte-timeline-view');
		var element = $L('[data-date="'+date.format('DD-MM-YYYY')+'"]',timeline)[0];
		var style = getComputedStyle(element);
		elem.style.setProperty('--lyte-timelineview-col-number',style.getPropertyValue('--lyte-timelineview-col-number'));
	})
})
Lyte.Component.registerHelper("lyteUiTimelineViewAddClass",function(classList,elem){
	var ElemclassList = elem.classList;
	if(!classList){
		classList = '';
	}
	if(ElemclassList.contains('draggable-element') && ElemclassList.contains('draggable-handle-element') ){
		return classList + ' draggable-element draggable-handle-element lyteTimelineViewEvent';
	}
	return 'lyteTimelineViewEvent ' +classList;
})
Lyte.Component.registerHelper("lyteUiTimelineGridOverlay",function(date,view){
	if(view == 'day' ){
		var date = date.getDObj();
		if(date.getDay() == 6 || date.getDay() == 0){
			return true;
		}else{
			return false;
		}
	}else if(view == 'month' ){
		return (date.month+1) % 2 == 0 ? true : false;
	}else if(view == 'week' && date && date.week ){
		var week = parseInt(date.week.split('W')[1])
		return (week % 2) == 0 ? true : false; 
		
	}	
})
Lyte.Component.registerHelper("lyteUiTimelineViewHasScroll",function(eventArray,height){
	if( height && !eventArray.length || eventArray.length < parseInt((height/40)-2)){
		return 'lyteTimelineViewNoScroll';
	}
})
Lyte.Component.registerHelper("lyteUiTimelineViewMonthClass",function(date){
	var quarter = parseInt(date.format('Q'));
	var quarterClass ;
	if(quarter%2 == 0){
		quarterClass = 'lyteTimelineViewEvenQuarter';
	}else{
		quarterClass = 'lyteTimelineViewOddQuarter';
	}
	return quarterClass;
})
if( !_lyteUiUtils.registeredCustomElements[ 'lyte-timeline-view-accordion' ] ) {
	_lyteUiUtils.registeredCustomElements[ 'lyte-timeline-view-accordion' ] = true; 
	
	Lyte.createCustomElement( "lyte-timeline-view-accordion", {
		"connectedCallback": function() {
			var timelineView = this.closest('lyte-timeline-view');
			var container = $L('.lyteTimelineViewContentElem',timelineView)[0];
			if(timelineView.getMethods('onGroupRender')){
				var userList = timelineView.getData('ltPropGroupby');
				var groupData = timelineView.getData('groupByData');
				var scroll = $L('.lyteTimelineViewTable',timelineView)[0];
				var promise = timelineView.component.executeMethod('onGroupRender',groupData[groupData.length - 1],timelineView);
				var _this = this;
				if(promise && promise.then){
					promise.then(function(value){
						if(value && _this.getBoundingClientRect().bottom <= (scroll.getBoundingClientRect().top + timelineView.getData('ltPropMaxHeight'))  ){
							var cs = parseInt(window.getComputedStyle(container).getPropertyValue('--lyte-timelineview-row-end'));
							container.style.setProperty('--lyte-timelineview-row-end',cs+groupData.length)
							timelineView.component.addGroupByUser(groupData.length );
						}else{
							timelineView.component.lastaccordion = _this;
						}
					})
				}else{
					timelineView.component.setTodayPosition();
					if( this.getBoundingClientRect().bottom <= (scroll.getBoundingClientRect().top + timelineView.getData('ltPropMaxHeight')) ){
						var cs = parseInt(window.getComputedStyle(container).getPropertyValue('--lyte-timelineview-row-end'));
						container.style.setProperty('--lyte-timelineview-row-end',cs+groupData.length)
						timelineView.component.addGroupByUser(groupData.length );
					}else{
						timelineView.component.lastaccordion = this;
					}
				}
			}
		}
	});
}
Lyte.Component.registerHelper("lyteUiTimelineViewLineCount",function(date,drawLine,elem){
	date = date.getDObj();
	var startOfMonth = new Date(date.getFullYear(),date.getMonth()+1,0);
	var lineCount = 0;
	if(drawLine){
		var startOfMonth = new Date(date.getFullYear(),date.getMonth(),1);
		var month = date.getMonth();
		var year = date.getFullYear();
		if(startOfMonth.getDay() !== this.component.getData('ltPropWeekStart')){
			var weeklast = (( startOfMonth.getDay() - this.component.getData('ltPropWeekStart') ) % 7) + 1;
			startOfMonth.setDate(startOfMonth.getDate() + 7 - weeklast + 1 );
		}
		var lastOfMonth = new Date(date.getFullYear(),date.getMonth()+1,0);
		while( startOfMonth.getFullYear()  == year ){
			
			if( startOfMonth.getMonth() === month ){
				if(startOfMonth.getDate()  !== 1 && startOfMonth.getDate() !== lastOfMonth.getDate()){
					lineCount = this.component.findNoOfworkingDay(date,startOfMonth.getDate());
					var div = document.createElement('div');
					div.classList.add('lyteTimelineQuarterViewLines');
					div.style.setProperty('--lyte-timelineView-count',lineCount)
					elem.appendChild(div);
					weeklast = 0;
				}
			}else{
				break;
			}
			startOfMonth.setDate( startOfMonth.getDate() + 7 );
		}
		startOfMonth.setDate( startOfMonth.getDay() - 7 );
		
		lineCount = this.component.findNoOfworkingDay(date,lastOfMonth.getDate());
	}else{
		var lineCount = this.component.findNoOfworkingDay(date,startOfMonth.getDate());
	}
	
	return lineCount;
})
Lyte.Component.registerHelper('lyteUiTimelineViewFindEndOf',function(date,view,elem){
	$L.fastdom.mutate(function(){
		var timeline = elem.closest('lyte-timeline-view');
		if(view == 'quarter'){
			var whichQuarter = parseInt(date.format('Q'));
			var quarterEndMonth =  whichQuarter * 3;
			if(quarterEndMonth == parseInt(date.format('MM'))){
				elem.classList.add('lyteTimelineViewEndOfSection');
			}
		}else if(view == 'week' || view == 'month'){
			var dateformat = date.format('DD-MM-YYYY');
			var duplicateDate = $L.moment(date.getDObj().toString()).endOf(view);
			while(timeline && !timeline.component.isWorkingDayOnly(duplicateDate.getDObj())){
				duplicateDate.subtract(1,'date');
			}
			
			if(dateformat == duplicateDate.format('DD-MM-YYYY')){
				elem.classList.add('lyteTimelineViewEndOfSection');
			}
		}
	})	
})

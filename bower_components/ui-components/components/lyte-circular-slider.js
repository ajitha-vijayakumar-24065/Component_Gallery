Lyte.Component.register("lyte-circular-slider", {
_template:"<template tag-name=\"lyte-circular-slider\" onclick=\"{{action('click',event)}}\"> <svg class=\"lyteCirSliderSvg\" viewBox=\"0 0 120 120\"> <g class=\"lyteCirSliderWrapper\"> <circle class=\"lyteCirSliderOuterCircle\" cx=\"60\" cy=\"60\" r=\"{{radius}}\" fill=\"none\" stroke=\"{{ltPropStrokeBackgroundColor}}\" stroke-width=\"{{ltPropStrokeWidth}}\"></circle> <circle class=\"lyteCirSliderStrokeCircle\" cx=\"60\" cy=\"60\" r=\"{{radius}}\" fill=\"none\" stroke=\"{{ltPropStrokeColor}}\" stroke-width=\"{{ltPropStrokeWidth}}\" stroke-dasharray=\"{{dashArray}}\" stroke-dashoffset=\"{{dashOffset}}\"></circle> </g> <template is=\"if\" lyte-if=\"true\" value=\"{{expHandlers(textValue,'!=',undefined)}}\"></template> </svg> <div class=\"lyteCirSliderHandlerWrapper\"> <span class=\"lyteCirSliderHandler\" lt-prop-title=\"{{if(ltPropTooltip,if(textValue,textValue,ltPropValue),'')}}\" lt-prop-tooltip-config=\"{{if(ltPropTooltip,ltPropTooltipConfig)}}\" lt-prop-tooltip-style=\"{{if(ltPropTooltip,ltPropTooltipStyle)}}\" lt-prop-tooltip-class=\"{{if(ltPropTooltip,ltPropTooltipClass)}}\" aria-valuemin=\"{{ltPropMin}}\" aria-valuemax=\"{{ltPropMax}}\" aria-valuenow=\"{{if(textValue,textValue,ltPropValue)}}\" aria-valuetext=\"{{expHandlers(ltPropAriaLabel,'+',if(textValue,textValue,ltPropValue))}}\" aria-label=\"{{if(textValue,textValue,ltPropValue)}}\" role=\"slider\" onmousedown=\"{{action('mousedown',event)}}\" onkeydown=\"{{action('keydown',event)}}\" tabindex=\"0\"> </span></div> </template>",
_dynamicNodes : [{"type":"attr","position":[1,1,1]},{"type":"attr","position":[1,1,3]},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0]}]}},"default":{},"svg":true,"actualTemplate":"<template is=\"if\" value=\"{{textValue != undefined}}\"><template case=\"true\" depth=\"1\"><svg> <text x=\"60\" y=\"60\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"16\" fill=\"black\" style=\"user-select: none;\">{{textValue}}</text> </svg></template></template>"},{"type":"attr","position":[3,1]}],
_templateAttributes :{"type":"attr","position":[]},
_observedAttributes :["ltPropValue","ltPropMin","ltPropMax","ltPropStrokeWidth","ltPropStrokeColor","ltPropStrokeBackgroundColor","ltPropTextDisplay","ltPropDigits","ltPropStopAtEnd","ltPropStartDirection","ltPropAtend","ltPropDisabled","ltPropTooltip","ltPropTooltipConfig","ltPropTooltipStyle","ltPropTooltipClass","ltPropStep","ltPropAriaLabel","dashOffset","textValue","radius","dashArray"],


    data: function () {
        return {
            ltPropValue: Lyte.attr('number', { default: 0 }),
            ltPropMin: Lyte.attr('number', { default: 0 }),
            ltPropMax: Lyte.attr('number', { default: 100 }),
            ltPropStrokeWidth: Lyte.attr('number', { default: 10 }),
            ltPropStrokeColor: Lyte.attr('string', { default: "#42a2eb" }),
            ltPropStrokeBackgroundColor: Lyte.attr('string', { default: "#DCE0E3" }),
            // ltPropRadius: Lyte.attr('number', { default: 60 })
            // ltPropHandlerColor: Lyte.attr('string', { default: "red" }),
            ltPropTextDisplay: Lyte.attr('string', { default: "percent" }),
            ltPropDigits: Lyte.attr('number', { default: 0 }),
            ltPropStopAtEnd: Lyte.attr('boolean', { default: false }),
            ltPropStartDirection: Lyte.attr('string', { default: 'top' }),
            ltPropAtend: Lyte.attr('string', { default: 'default' }),
            ltPropDisabled: Lyte.attr('boolean', { default: false }),
            ltPropTooltip: Lyte.attr('boolean', { default: true }),
            ltPropTooltipConfig: Lyte.attr('object', { default: { "position": "top" } }),
            ltPropTooltipStyle: Lyte.attr('string', { default: '' }),
            ltPropTooltipClass: Lyte.attr('string', { default: '' }),
            ltPropStep: Lyte.attr('number', { default: 1 }),
            ltPropAriaLabel: Lyte.attr('string', { default: '' }),

            dashOffset: Lyte.attr('number', { default: 345.5749 }),
            textValue: Lyte.attr('string'),
            radius: Lyte.attr('number', { default: 55 }),
            dashArray: Lyte.attr('number', { default: 345.5749 })
        }
    },

    didConnect: function () {
        var $node = this.$node,
            rotateVal;
        $node.mainCircle = $L('.lyteCirSliderOuterCircle', $node).get(0);
        $node.handler = $L('.lyteCirSliderHandler', $node).get(0);
        $node.handlerWrapper = $L('.lyteCirSliderHandlerWrapper', $node).get(0);
        switch (this.data.ltPropStartDirection) {
            case 'right': {
                rotateVal = 0;
                break;
            }
            case 'bottom': {
                rotateVal = 90;
                break;
            }
            case 'left': {
                rotateVal = 180;
                break;
            }
            default: {
                rotateVal = 270;
            }
        }
        $L('.lyteCirSliderWrapper', $node).get(0).setAttribute("transform", "rotate(" + rotateVal + ", 60, 60)");
        this.rotateVal = rotateVal;
        var halfWidth = this.data.ltPropStrokeWidth / 2,
            radius = 60 - halfWidth;
        this.setData('radius', radius);
        this.setData('dashArray', 2 * Math.PI * radius);
        $node.handler.style.transform = "translate(" + -(halfWidth + $node.handler.offsetWidth / 2) + "px, -50%)";
    },

    actions: {
        click: function (event) {
            if (this.preventClick || this.data.ltPropDisable || event.target.tagName != 'circle') {
                delete this.preventClick;
                return;
            }
            $L(this.$node).addClass('lyteCircularSliderAnimation');
            this.transEnd = this.transitionend.bind(this);
            this.$node.handlerWrapper.addEventListener('transitionend', this.transEnd);
            if (!parseFloat(getComputedStyle(this.$node.handlerWrapper).transitionDuration)) {
                this.transEnd();
            }
            this.angleFromPoint(event.x, event.y);
        },

        mousedown: function (event) {
            if (this.data.ltPropDisabled) {
                return;
            }
            var $node = this.$node,
                handler = $node.handler;
            this.up = this.mouseup.bind(this);
            this.move = this.mousemove.bind(this);
            !this.data.ltPropStopAtEnd && this.angleFromPoint(event.x, event.y);
            if (this.prevAngle == undefined) {
                var bcr = handler.getBoundingClientRect();
                if (this.data.ltPropValue == this.data.ltPropMin) {
                    this.prevAngle = 0;
                } else {
                    this.angleFromPoint(bcr.x + (bcr.width / 2), (bcr.y + (bcr.height / 2)), false, true);
                }
            }
            $L($node).addClass('lyteCircularSliderDrag');
            document.addEventListener('mousemove', this.move);
            document.addEventListener('mouseup', this.up);
        },

        keydown: function (event) {
            if (this.data.ltPropDisabled) {
                return;
            }
            var prevent,
                data = this.data,
                value = data.ltPropValue,
                step = data.ltPropStep;
            switch (event.key) {
                case 'ArrowUp':
                case 'ArrowRight': {
                    var newVal = value + step;
                    this.changeValue(this.checkVal(newVal));
                    prevent = true;
                    break;
                }
                case 'ArrowDown':
                case 'ArrowLeft': {
                    var newVal = data.ltPropDigits ? value - step : Math.floor(this.actVal) - step;
                    this.changeValue(this.checkVal(newVal));
                    prevent = true;
                    break;
                }
                case 'Home': {//fn left
                    this.changeValue(data.ltPropMin);
                    prevent = true;
                    break;
                }
                case 'End': {
                    this.changeValue(data.ltPropMax);
                    prevent = true;
                    break;
                }
            }
            prevent && event.preventDefault();
        }
    },

    disabled: function () {
        $L(this.$node)[this.data.ltPropDisabled ? 'addClass' : 'removeClass']('lyteCircularSliderDisabled');
    }.observes('ltPropDisabled').on('init'),

    valObs: function () {
        if (this.avoid) {
            delete this.avoid;
            return;
        }
        this.changeValue(this.data.ltPropValue, true);
    }.observes('ltPropValue').on('didConnect'),

    changeValue: function (custVal, fromObs) {
        var data = this.data,
            min = data.ltPropMin,
            max = data.ltPropMax,
            $node = this.$node,
            newVal = this.checkVal(custVal);
        if (newVal != custVal) {
            this.setData('ltPropValue', newVal);
        } else {
            var textType = data.ltPropTextDisplay,
                digits = data.ltPropDigits,
                percent;
            var setVal = digits ? parseFloat(custVal).toFixed(digits) : parseInt(custVal),
                valueChanged;
            if (!data.ltPropStopAtEnd && !fromObs/* && textType == "value"*/) {
                if (setVal == max || setVal == min) {
                    switch (data.ltPropAtend) {
                        case 'combine':
                            {
                                var p1 = Math.abs(max - this.prevValue),
                                    p2 = Math.abs(this.prevValue - min);
                                if (p1 < p2) {
                                    setVal = max;
                                } else {
                                    setVal = min;
                                }
                            }
                            break;
                        case 'start':
                            {
                                setVal = min;
                            }
                            break;
                        case 'end':
                            {
                                setVal = max;
                            }
                    }
                } else {
                    this.prevValue = setVal;
                }
            }
            percent = (setVal - min) / (max - min);
            if (textType == "value") {
                this.setData('textValue', setVal);
            } else if (textType == 'percent') {
                var prctVal = Math.round(percent * 100);
                this.setData('textValue', prctVal + '%');
            }
            this.setData('dashOffset', (1 - percent) * (data.dashArray));
            valueChanged = this.data.ltPropValue != setVal
            if (!fromObs && valueChanged) {
                this.avoid = true;
                this.setData('ltPropValue', setVal);
            }
            this.actVal = custVal;
            this.$node.handlerWrapper.style.transform = "rotate(" + (this.rotateVal + (percent * 360)) + "deg)";
            valueChanged && this.getMethods('onValueChange') && this.executeMethod('onValueChange', setVal, $node);
        }
    },

    angleFromPoint: function (x, y, drag, readonly) {
        var pos = this.$node.mainCircle.getBoundingClientRect(),
            angle = Math.atan2((y - (pos.y + (pos.height / 2))), (x - (pos.x + (pos.width / 2)))) * (180 / Math.PI),
            anglediff;
        angle < 0 && (angle += 360);
        angle += 360 - this.rotateVal;
        angle > 360 && (angle -= 360);
        anglediff = angle - (this.prevAngle == undefined ? 0 : this.prevAngle);
        this.data.ltPropStopAtEnd && drag && Math.abs(anglediff) > 30 && (angle = anglediff < 0 ? 360 : 0);
        if (!readonly && this.prevAngle == angle && this.transEnd) {
            this.transitionend();
        }
        this.prevAngle = angle;
        if (readonly) {
            return angle;
        }
        this.changeValue(this.data.ltPropMin + (Math.abs(this.data.ltPropMax - (this.data.ltPropMin)) * (angle / 360)));
    },

    mousemove: function (event) {
        this.angleFromPoint(event.x, event.y, true);
    },

    mouseup: function () {
        document.removeEventListener('mousemove', this.move);
        document.removeEventListener('mouseup', this.up);
        delete this.move;
        delete this.up;
        this.preventClick = true;
        $L(this.$node).removeClass('lyteCircularSliderDrag');
    },

    checkVal: function (value) {
        var data = this.data,
            atend = data.ltPropAtend,
            max = data.ltPropMax,
            min = data.ltPropMin;
        if (value == undefined || isNaN(value)) {
            return min;
        }
        if (value < max && value > min) {
            return value;
        }
        if (data.ltPropStopAtEnd) {
            if (value > max) {
                value = max;
            } else if (value < min) {
                value = min;
            }
        } else {
            if (value == max || value == min) {
                atend == 'end' && (value = max)
                atend == 'start' && (value = min)
            }
            if (value > max) {
                value = min + (value % max);
            } else if (value < min) {
                value = max - (min % value);
            }
        }
        return value;
    },

    transitionend: function (event) {
        $L(this.$node).removeClass('lyteCircularSliderAnimation');
        this.$node.handlerWrapper.removeEventListener('transitionend', this.transEnd);
        delete this.transEnd;
        this.$node.handler.focus();
    }

})
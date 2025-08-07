! function(t) {
    "use strict";
    "function" == typeof define && define.amd ? define(["jquery"], t) : "object" == typeof exports ? module.exports = t(require("jquery")) : t(jQuery)
}(function(t) {
    "use strict";

    function i(t) {
        return t && (0 === t.offsetWidth || 0 === t.offsetHeight || !1 === t.open)
    }

    function e(t) {
        for (var e = [], n = t.parentNode; i(n);) e.push(n), n = n.parentNode;
        return e
    }

    function n(t, i) {
        function n(t) {
            void 0 !== t.open && (t.open = !t.open)
        }
        var s = e(t),
            o = s.length,
            a = [],
            r = t[i];
        if (o) {
            for (var l = 0; l < o; l++) a[l] = s[l].style.cssText, s[l].style.setProperty ? s[l].style.setProperty("display", "block", "important") : s[l].style.cssText += ";display: block !important", s[l].style.height = "0", s[l].style.overflow = "hidden", s[l].style.visibility = "hidden", n(s[l]);
            r = t[i];
            for (var h = 0; h < o; h++) s[h].style.cssText = a[h], n(s[h])
        }
        return r
    }

    function s(t, i) {
        var e = parseFloat(t);
        return Number.isNaN(e) ? i : e
    }

    function o(t) {
        return t.charAt(0).toUpperCase() + t.substr(1)
    }

    function a(i, e) {
        if (this.$window = t(window), this.$document = t(document), this.$element = t(i), this.options = t.extend({}, d, e), this.polyfill = this.options.polyfill, this.orientation = this.$element[0].getAttribute("data-orientation") || this.options.orientation, this.onInit = this.options.onInit, this.onSlide = this.options.onSlide, this.onSlideEnd = this.options.onSlideEnd, this.DIMENSION = u.orientation[this.orientation].dimension, this.DIRECTION = u.orientation[this.orientation].direction, this.DIRECTION_STYLE = u.orientation[this.orientation].directionStyle, this.COORDINATE = u.orientation[this.orientation].coordinate, this.polyfill && h) return !1;
        this.identifier = "js-" + r + "-" + l++, this.startEvent = this.options.startEvent.join("." + this.identifier + " ") + "." + this.identifier, this.moveEvent = this.options.moveEvent.join("." + this.identifier + " ") + "." + this.identifier, this.endEvent = this.options.endEvent.join("." + this.identifier + " ") + "." + this.identifier, this.toFixed = (this.step + "").replace(".", "").length - 1, this.$fill = t('<div class="' + this.options.fillClass + '" />'), this.$handle = t('<div class="' + this.options.handleClass + '" />'), this.$range = t('<div class="' + this.options.rangeClass + " " + this.options[this.orientation + "Class"] + '" id="' + this.identifier + '" />').insertAfter(this.$element).prepend(this.$fill, this.$handle), this.$element.css({
            position: "absolute",
            width: "1px",
            height: "1px",
            overflow: "hidden",
            opacity: "0"
        }), this.handleDown = t.proxy(this.handleDown, this), this.handleMove = t.proxy(this.handleMove, this), this.handleEnd = t.proxy(this.handleEnd, this), this.init();
        var n = this;
        this.$window.on("resize." + this.identifier, function(t, i) {
            return i = i || 100,
                function() {
                    if (!t.debouncing) {
                        var e = Array.prototype.slice.apply(arguments);
                        t.lastReturnVal = t.apply(window, e), t.debouncing = !0
                    }
                    return clearTimeout(t.debounceTimeout), t.debounceTimeout = setTimeout(function() {
                        t.debouncing = !1
                    }, i), t.lastReturnVal
                }
        }(function() {
            ! function(t, i) {
                var e = Array.prototype.slice.call(arguments, 2);
                setTimeout(function() {
                    return function() {
                        n.update(!1, !1)
                    }.apply(null, e)
                }, 300)
            }(function() {
                n.update(!1, !1)
            }, 300)
        }, 20)), this.$document.on(this.startEvent, "#" + this.identifier + ":not(." + this.options.disabledClass + ")", this.handleDown), this.$element.on("change." + this.identifier, function(t, i) {
            if (!i || i.origin !== n.identifier) {
                var e = t.target.value,
                    s = n.getPositionFromValue(e);
                n.setPosition(s)
            }
        })
    }
    Number.isNaN = Number.isNaN || function(t) {
        return "number" == typeof t && t != t
    };
    var r = "rangeslider",
        l = 0,
        h = function() {
            var t = document.createElement("input");
            return t.setAttribute("type", "range"), "text" !== t.type
        }(),
        d = {
            polyfill: !0,
            orientation: "horizontal",
            rangeClass: "rangeslider",
            disabledClass: "rangeslider--disabled",
            activeClass: "rangeslider--active",
            horizontalClass: "rangeslider--horizontal",
            verticalClass: "rangeslider--vertical",
            fillClass: "rangeslider__fill",
            handleClass: "rangeslider__handle",
            startEvent: ["mousedown", "touchstart", "pointerdown"],
            moveEvent: ["mousemove", "touchmove", "pointermove"],
            endEvent: ["mouseup", "touchend", "pointerup"]
        },
        u = {
            orientation: {
                horizontal: {
                    dimension: "width",
                    direction: "left",
                    directionStyle: "left",
                    coordinate: "x"
                },
                vertical: {
                    dimension: "height",
                    direction: "top",
                    directionStyle: "bottom",
                    coordinate: "y"
                }
            }
        };
    return a.prototype.init = function() {
        this.update(!0, !1), this.onInit && "function" == typeof this.onInit && this.onInit()
    }, a.prototype.update = function(t, i) {
        (t = t || !1) && (this.min = s(this.$element[0].getAttribute("min"), 0), this.max = s(this.$element[0].getAttribute("max"), 100), this.value = s(this.$element[0].value, Math.round(this.min + (this.max - this.min) / 2)), this.step = s(this.$element[0].getAttribute("step"), 1)), this.handleDimension = n(this.$handle[0], "offset" + o(this.DIMENSION)), this.rangeDimension = n(this.$range[0], "offset" + o(this.DIMENSION)), this.maxHandlePos = this.rangeDimension - this.handleDimension, this.grabPos = this.handleDimension / 2, this.position = this.getPositionFromValue(this.value), this.$element[0].disabled ? this.$range.addClass(this.options.disabledClass) : this.$range.removeClass(this.options.disabledClass), this.setPosition(this.position, i)
    }, a.prototype.handleDown = function(t) {
        if (t.preventDefault(), this.$document.on(this.moveEvent, this.handleMove), this.$document.on(this.endEvent, this.handleEnd), this.$range.addClass(this.options.activeClass), !((" " + t.target.className + " ").replace(/[\n\t]/g, " ").indexOf(this.options.handleClass) > -1)) {
            var i = this.getRelativePosition(t),
                e = this.$range[0].getBoundingClientRect()[this.DIRECTION],
                n = this.getPositionFromNode(this.$handle[0]) - e,
                s = "vertical" === this.orientation ? this.maxHandlePos - (i - this.grabPos) : i - this.grabPos;
            this.setPosition(s), i >= n && i < n + this.handleDimension && (this.grabPos = i - n)
        }
    }, a.prototype.handleMove = function(t) {
        t.preventDefault();
        var i = this.getRelativePosition(t),
            e = "vertical" === this.orientation ? this.maxHandlePos - (i - this.grabPos) : i - this.grabPos;
        this.setPosition(e)
    }, a.prototype.handleEnd = function(t) {
        t.preventDefault(), this.$document.off(this.moveEvent, this.handleMove), this.$document.off(this.endEvent, this.handleEnd), this.$range.removeClass(this.options.activeClass), this.$element.trigger("change", {
            origin: this.identifier
        }), this.onSlideEnd && "function" == typeof this.onSlideEnd && this.onSlideEnd(this.position, this.value)
    }, a.prototype.cap = function(t, i, e) {
        return t < i ? i : t > e ? e : t
    }, a.prototype.setPosition = function(t, i) {
        var e, n;
        void 0 === i && (i = !0), e = this.getValueFromPosition(this.cap(t, 0, this.maxHandlePos)), n = this.getPositionFromValue(e), this.$fill[0].style[this.DIMENSION] = n + this.grabPos + "px", this.$handle[0].style[this.DIRECTION_STYLE] = n + "px", this.setValue(e), this.position = n, this.value = e, i && this.onSlide && "function" == typeof this.onSlide && this.onSlide(n, e)
    }, a.prototype.getPositionFromNode = function(t) {
        for (var i = 0; null !== t;) i += t.offsetLeft, t = t.offsetParent;
        return i
    }, a.prototype.getRelativePosition = function(t) {
        var i = o(this.COORDINATE),
            e = this.$range[0].getBoundingClientRect()[this.DIRECTION],
            n = 0;
        return void 0 !== t.originalEvent["client" + i] ? n = t.originalEvent["client" + i] : t.originalEvent.touches && t.originalEvent.touches[0] && void 0 !== t.originalEvent.touches[0]["client" + i] ? n = t.originalEvent.touches[0]["client" + i] : t.currentPoint && void 0 !== t.currentPoint[this.COORDINATE] && (n = t.currentPoint[this.COORDINATE]), n - e
    }, a.prototype.getPositionFromValue = function(t) {
        var i;
        return i = (t - this.min) / (this.max - this.min), Number.isNaN(i) ? 0 : i * this.maxHandlePos
    }, a.prototype.getValueFromPosition = function(t) {
        var i, e;
        return i = t / (this.maxHandlePos || 1), e = this.step * Math.round(i * (this.max - this.min) / this.step) + this.min, Number(e.toFixed(this.toFixed))
    }, a.prototype.setValue = function(t) {
        t === this.value && "" !== this.$element[0].value || this.$element.val(t).trigger("input", {
            origin: this.identifier
        })
    }, a.prototype.destroy = function() {
        this.$document.off("." + this.identifier), this.$window.off("." + this.identifier), this.$element.off("." + this.identifier).removeAttr("style").removeData("plugin_" + r), this.$range && this.$range.length && this.$range[0].parentNode.removeChild(this.$range[0])
    }, t.fn[r] = function(i) {
        var e = Array.prototype.slice.call(arguments, 1);
        return this.each(function() {
            var n = t(this),
                s = n.data("plugin_" + r);
            s || n.data("plugin_" + r, s = new a(this, i)), "string" == typeof i && s[i].apply(s, e)
        })
    }, "rangeslider.js is available in jQuery context e.g $(selector).rangeslider(options);"
}), 


$(function() {

    var no_of_empoyees = 100;
    var typical_team_size = 10;
    var avg_salary_per_employee = 24000;
    var avg_mgment_salary_per_year = 50000;
    var no_of_recruiters = 10;
    var lieu_notice_of_leaves = 1;
    var recrutmnt_cost_starting_salary = 20;
    var percntge_on_mangment_time_hr_issues = 30;
    var agile_check = false;
    var fullly_loaded_cost_factor = 1.5;
    var team_assignment_frequency_yearly = 2;
    var no_recruiters_per_year = 10;

    $("#noOfEmployees").rangeslider({
        polyfill: false,
        onSlide: function(position, value) {
            $('#noEmp').text(value);
            no_of_empoyees = value;

            // Call the PerformaCalculatio Func
            PerformCalculation();
            
        }
    });
    $("#teamSize").rangeslider({
        polyfill: false,
        onSlide: function(position, value) {
            $('#tmsiz').text(value);
            typical_team_size = value;

            // Call the PerformaCalculatio Func
            PerformCalculation();
        }
    });
    $("#percentage_assignment").rangeslider({
        polyfill: false,
        onSlide: function(position, value) {
            $('#perasst').text(value);
            // Call the PerformaCalculatio Func
            PerformCalculation();
        }
    });
    $("#rectslary").rangeslider({
        polyfill: false,
        onSlide: function(position, value) {
            $('#rectry').text(value);
            recrutmnt_cost_starting_salary = value;
            // Call the PerformaCalculatio Func
            PerformCalculation();
        }
    });
    $("#nurecruiters").rangeslider({
        polyfill: false,
        onSlide: function(position, value) {
            $('#rectnumbers').text(value);
            no_recruiters_per_year = value;
            // Call the PerformaCalculatio Func
            PerformCalculation();
        }
    });
    $("#pctmangentissue").rangeslider({
        polyfill: false,
        onSlide: function(position, value) {
            $('#issuemangepct').text(value);
            percntge_on_mangment_time_hr_issues = value;
            // Call the PerformaCalculatio Func
            PerformCalculation();
        }
    });


// ====================================================
    $('#avgSalary button').click(function(e){
        e.preventDefault();
        $('#avgSalary button').removeClass('selected');
        $(this).addClass('selected');
        avg_salary_per_employee = $(this).val();
        $('#avgSalaryHid').val($(this).val());  
        // Call the PerformaCalculatio Func
            PerformCalculation();
    });
    
    $('#avgMngSalary button').click(function(e){
        e.preventDefault();
        $('#avgMngSalary button').removeClass('selected');
        $(this).addClass('selected');
        avg_mgment_salary_per_year = $(this).val();
        $('#avgMgrSalaryHid').val($(this).val());  
        // Call the PerformaCalculatio Func
            PerformCalculation();
    });

    $('#avgSalary input').change(function(){
        var avgval = $(this).val();
        if (avgval !== NaN) {
            avg_salary_per_employee = avgval;
        }
        // Call the PerformaCalculatio Func
            PerformCalculation();
    })

    $('#avgMngSalary input').change(function(){
        var mgtval = $(this).val();
        if (mgtval !== NaN) {
            avg_mgment_salary_per_year = mgtval;
        }
        // Call the PerformaCalculatio Func
            PerformCalculation();
    })

    $('#lieue_notice').change(function(){
        var lieuval = $(this).val();
        if (lieuval !== NaN) {
            lieu_notice_of_leaves = lieuval;
        }
        // Call the PerformaCalculatio Func
            PerformCalculation();
    })

    $('#loaded_cost_factor').change(function(){
        var fullcostfact = $(this).val();
        if (fullcostfact !== NaN) {
            fullly_loaded_cost_factor = fullcostfact;
        }
        // Call the PerformaCalculatio Func
            PerformCalculation();
    })

    $('#frequency_team_assigment').change(function(){
        var temfrqeasmnt = $(this).val();
        if (temfrqeasmnt !== NaN) {
            team_assignment_frequency_yearly = temfrqeasmnt;
        }
        // Call the PerformaCalculatio Func
            PerformCalculation();
    })

    var advanceFieldFlag = false;
    $('#advance').click(function(){
        $('.defaultInput').animate({scrollTop:370}, 'slow')
        $('.advncFields').toggle();
        advanceFieldFlag = !advanceFieldFlag;
        if (advanceFieldFlag) {
            $(this).text('Basic');
        } else {
            $(this).text('Advance');
        }
    });

    var proceedFieldFlag = false;
    $('#proceed').click(function(){
        if (!proceedFieldFlag) {
            $('.defaultInput').toggle();
            $('.sendEmail').toggle();
            $('#advance').hide();
            $('#proceed').hide();
            $(this).text('Submit');
            proceedFieldFlag = true;
        }
    });

    $('#switch').change(function(){
        agile_check = $(this).is(":checked");
        // Call the PerformaCalculatio Func
            PerformCalculation();
    });

    // ==========================================

    function numberWithCommas(x) {
        return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    function kFormatter(num) {
        return Math.abs(num) > 999 ? Math.sign(num)*((Math.abs(num)/1000).toFixed(0)) + 'k' : Math.sign(num)*Math.abs(num)
    }



    function PerformCalculation() {
        // Calculate the Values
        var B6 = recrutmnt_cost_starting_salary / 100 * avg_salary_per_employee;
        var B4 = no_of_recruiters;
        var B10 = 30;
        var B20Dashboard = (no_recruiters_per_year / 100 * no_of_empoyees);
        var B12 = Math.ceil(B10 / 100 * B20Dashboard)
        var B14 = B6 * B12;
        var B16 = B12 * (avg_salary_per_employee / 12) * lieu_notice_of_leaves;
        var B18 = B14 + B16;
        var B22 = B18 - (30 / 100 * B18);
        // B22 Calculation Ended

        var B48 = avg_mgment_salary_per_year * fullly_loaded_cost_factor;
        var B46 = Math.round(no_of_empoyees / typical_team_size);
        var B50 = B46 * B48;
        var B52 = (percntge_on_mangment_time_hr_issues / 100 * B50) * (agile_check ? 1 : 2);
        var B56 = B52 - (20 / 100 * B52) * (agile_check ? 1 : 2);
        // B56 Calculation Ended

        var _a = 12 / team_assignment_frequency_yearly;
        var B34 = ((20/100 * _a).toFixed(2)) * (agile_check ? 1 : 2);
        var B36 = B48 / 12 * B34 * B46;
        var B40 = B36 - (20 / 100 * B36);
        // B40 Calculation Ended

        var B61 = no_of_empoyees;
        var B63 = B61 - B46;
        var B65 = avg_salary_per_employee * fullly_loaded_cost_factor;
        var B69 = 20;
        var B67 = B63 * B65;
        var _b = 20/100*B67;
        var B71 = B67 - _b;
        // B71 Calculation Ended

        var projected_cost_with_TPHR = Math.round(B22 + B56 + B40 + B71);

        var B18 = B14 + B16;
        var B52 = (percntge_on_mangment_time_hr_issues / 100 * B50) * (agile_check ? 1 : 2);
        var projected_cost_with_out_TPHR = Math.round(B18 + B52 + B36 + B67);
        
        if(!projected_cost_with_TPHR) {
            projected_cost_with_TPHR = 1;
        }
        if(!projected_cost_with_out_TPHR) {
            projected_cost_with_out_TPHR = 1;
        }

        var percentage_projected_graph = (projected_cost_with_TPHR / projected_cost_with_out_TPHR) * 100;


        // ===========================================  Update the DOM
        $('#projected_with_tphr').text('£ ' + numberWithCommas(projected_cost_with_TPHR));
        $('#projected_without_tphr').text('£ ' + numberWithCommas(projected_cost_with_out_TPHR));
        $('#idAnualSavingsTPHR').text('£ ' + numberWithCommas(projected_cost_with_out_TPHR - projected_cost_with_TPHR));
        $('#idTPHRCostPerYear').text('£ ' + numberWithCommas(no_of_empoyees * 240));

        $('#svg_1').attr('d', 'm10,190c1,0 313,24 532,' + '-' + (percentage_projected_graph * 2 - 15) + '');
        $('#projectedWITHTPHR').text(kFormatter(projected_cost_with_TPHR)).css('top',(160 - (percentage_projected_graph * 2)) + 'px');
        $('#projectedWITHOUTTPHR').text(kFormatter(projected_cost_with_out_TPHR));

        $('#projected_with_tphrHid').val(projected_cost_with_TPHR);
        $('#projected_without_tphrHid').val(projected_cost_with_out_TPHR);
        $('#tphr_cost_per_year').val(no_of_empoyees * 240);
        $('#tphr_anual_savings').val(projected_cost_with_out_TPHR - projected_cost_with_TPHR);

    }

    PerformCalculation();

});


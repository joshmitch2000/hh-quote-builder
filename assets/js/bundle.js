(()=>{function q(){let o=document.getElementById("form"),s=new URLSearchParams(window.location.search).has("elementor-preview");function e(){var i,a;return(i=o==null?void 0:o.querySelector(".elementor-field-group-package"))!=null&&i.classList.contains("elementor-hidden")?(a=o==null?void 0:o.querySelector(".elementor-field-group-addons"))!=null&&a.classList.contains("elementor-hidden")?3:2:1}function t(){let i=document.querySelector("#header_menu_section > .elementor-container");if(i){let r=i.getBoundingClientRect();if(r.height>0)return r.height;if(i.offsetHeight>0)return i.offsetHeight}let a=document.getElementById("header_menu_section")||document.querySelector(".elementor-sticky--active, .elementor-sticky");return a&&a.offsetHeight>0?a.offsetHeight:80}function n(){let a=e()===1?document.querySelector(".js-step1-only")||o:o||document.getElementById("package_quote_form");if(!a)return;let r=t(),m=window.scrollY+a.getBoundingClientRect().top-r-50;if(Math.abs(window.scrollY-m)<10)return;let y=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:Math.max(0,Math.round(m)),behavior:y?"auto":"smooth"})}let l=null;function p(){l&&cancelAnimationFrame(l),l=requestAnimationFrame(()=>{l=requestAnimationFrame(()=>{var r,u,m;l=null;let i=(m=(u=(r=Alpine.store("quote"))==null?void 0:r.selectedPackage)==null?void 0:u.addons)!=null?m:[],a=document.querySelector(".elementor-field-group-addons:not(.elementor-hidden)");i.length===0&&a||n()})})}if(window.HHQuoteNav=(function(){function i(){return o==null?void 0:o.querySelector(".e-form__step:not(.elementor-hidden)")}function a(){var r,u;(u=(r=i())==null?void 0:r.querySelector(".e-form__buttons__wrapper__button-next"))==null||u.click()}return{scrollToForm:p,afterPackageSelect(r){s||(a(),r===0&&a())}}})(),s)return;o==null||o.addEventListener("click",i=>{var u,m,y;if(i.target.closest(".e-form__buttons__wrapper__button-next")&&!((u=o==null?void 0:o.querySelector(".elementor-field-group-package"))!=null&&u.classList.contains("elementor-hidden"))&&!((m=Alpine.store("quote"))!=null&&m.selectedPackage)){i.preventDefault(),i.stopImmediatePropagation(),(y=document.getElementById("cards-container"))==null||y.scrollIntoView({behavior:"smooth",block:"start"});return}let r=i.target.closest(".e-form__buttons__wrapper__button-previous");r&&requestAnimationFrame(()=>{var v,b,k;let h=(k=(b=(v=Alpine.store("quote"))==null?void 0:v.selectedPackage)==null?void 0:b.addons)!=null?k:[],$=document.querySelector(".elementor-field-group-addons:not(.elementor-hidden)");h.length===0&&$&&r.click()})},{capture:!0});function f(){var a;let i=!((a=o==null?void 0:o.querySelector(".elementor-field-group-package"))!=null&&a.classList.contains("elementor-hidden"));document.querySelectorAll(".js-step1-only").forEach(r=>{r.style.display=i?"":"none"})}let d=e();function c(){f();let i=e();i!==d&&(d=i,p())}let g=document.querySelector(".elementor-form-fields-wrapper");g&&new MutationObserver(c).observe(g,{attributes:!0,attributeFilter:["class"],subtree:!0}),f()}function S(){document.addEventListener("alpine:init",()=>{Alpine.store("quote",{packages:[],coverageChoices:{},styleChoices:{},availableCoverage:[],styleToCoverages:{},_coverage:null,get coverage(){return this._coverage},set coverage(e){var t;if(this._coverage!==e&&(this._coverage=e,e&&this.style&&!((t=this.styleToCoverages[this.style])!=null&&t.includes(e)))){let n=Object.keys(this.styleToCoverages).find(l=>{var p;return(p=this.styleToCoverages[l])==null?void 0:p.includes(e)});this.style=n!=null?n:null}},style:null,selectedPackage:null,addonState:{},get availableCoverageList(){return this.availableCoverage.map(e=>({slug:e,label:this.coverageChoices[e]}))},get styleList(){return Object.keys(this.styleToCoverages).map(e=>({slug:e,label:this.styleChoices[e],isValid:this.coverage?this.styleToCoverages[e].includes(this.coverage):!1}))},get coverageLabel(){return this.coverageChoices[this.coverage]||""},get styleLabel(){return this.styleChoices[this.style]||""},get visiblePackages(){return!this.coverage||!this.style?[]:this.packages.filter(e=>e.coverage===this.coverage&&e.style===this.style)},get total(){if(!this.selectedPackage)return 0;let e=this.selectedPackage.price;for(let t of this.selectedPackage.addons){let n=this.addonState[t.id];if(!(n!=null&&n.checked))continue;let l=t.type==="quantity"?Number(n.qty||0):1;t.type==="quantity"&&!l||(e+=t.price*l)}return Math.round(e*100)/100},get addonSummaryLines(){return this.selectedPackage?this.selectedPackage.addons.filter(e=>{var t;return(t=this.addonState[e.id])==null?void 0:t.checked}).map(e=>{let t=e.type==="quantity"?Number(this.addonState[e.id].qty||0):1;if(e.type==="quantity"&&!t)return null;let n=Math.round(e.price*t*100)/100,l=e.type==="quantity"?`${t}x `:"";return{id:e.id,text:`${l}${e.label} + $${this.formatNumber(n)}`}}).filter(Boolean):[]},get hasSelectedAddons(){return this.addonSummaryLines.length>0},formatNumber(e){return Number(e||0).toLocaleString("en-US",{minimumFractionDigits:0,maximumFractionDigits:2})},clearSelection(){this.selectedPackage=null,this.addonState={}},selectPackage(e){this.selectedPackage=e,this.addonState=Object.fromEntries(e.addons.map(t=>[t.id,{checked:!1,qty:null}])),Alpine.nextTick(()=>window.HHQuoteNav.afterPackageSelect(e.addons.length))}});function o(e){var n;let t=Alpine.store("quote");t.packages=e.packages,t.coverageChoices=e.coverageChoices,t.styleChoices=e.styleChoices,t.availableCoverage=e.availableCoverage,t.styleToCoverages=e.styleToCoverages,t.coverage=e.defaultCoverage,t.style=(n=e.defaultStyle)!=null?n:null}function s(){let e=document.getElementById("hh-quote-data");if(!e)return!1;let t;try{t=JSON.parse(e.textContent)}catch(n){return console.error("[HH Quote Builder] Failed to parse quote data:",n),!0}return o(t),!0}if(!s()){let e=new MutationObserver(()=>{s()&&e.disconnect()});e.observe(document.documentElement,{childList:!0,subtree:!0})}Alpine.effect(()=>{let e=Alpine.store("quote");if(e.style&&!e.styleList.find(t=>t.slug===e.style&&t.isValid)){let t=e.styleList.find(n=>n.isValid);e.style=t?t.slug:null}}),Alpine.effect(()=>{let e=Alpine.store("quote");e.selectedPackage&&(e.selectedPackage.coverage!==e.coverage||e.selectedPackage.style!==e.style)&&e.clearSelection()})})}function x(){let o={selected_coverage:()=>Alpine.store("quote").coverageLabel||"",selected_style:()=>Alpine.store("quote").styleLabel||"",package_name:()=>{var s;return((s=Alpine.store("quote").selectedPackage)==null?void 0:s.label)||""},base_price:()=>{var e;let s=(e=Alpine.store("quote").selectedPackage)==null?void 0:e.price;return s!=null?Alpine.store("quote").formatNumber(s):""},estimated_total:()=>Alpine.store("quote").selectedPackage?Alpine.store("quote").formatNumber(Alpine.store("quote").total):"",selected_addons_summary:()=>{let s=Alpine.store("quote").addonSummaryLines.map(e=>e.text);return s.length>0?s.join(" \u2022 "):"None selected"}};document.addEventListener("alpine:init",()=>{Alpine.effect(()=>{for(let[s,e]of Object.entries(o)){let t=document.querySelector(`input[name="form_fields[${s}]"]`);t&&(t.value=e())}}),setTimeout(()=>{for(let s of Object.keys(o))document.querySelector(`input[name="form_fields[${s}]"]`)||console.warn(`[HH Quote Builder] Missing Elementor hidden field: form_fields[${s}]. Quote submissions will be incomplete until this field exists in the form.`)},4e3)})}function _(){let o=new URLSearchParams(window.location.search).has("elementor-preview");function s(){let e=document.getElementById("cards-container");e&&!e.hasChildNodes()&&(e.innerHTML=`
            <div id="cards" x-data>
                <template x-for="(pkg, index) in $store.quote.visiblePackages" :key="pkg.coverage + pkg.style + pkg.label">
                    <div class="package-card" :style="{ '--card-index': index }">
                        <h3 class="package-card__title" x-text="pkg.label"></h3>
                        <p class="package-card__price">$<span x-text="$store.quote.formatNumber(pkg.price)" class="price-amount"></span> <span class="price-suffix">+ GST</span></p>
                        <p class="package-card__description" x-text="pkg.description"></p>
                        <button type="button" class="package-card__select" @click="$store.quote.selectPackage(pkg)">Select this package</button>
                        <div class="package-card__divider" aria-hidden="true"></div>
                        <ul class="package-card__features">
                            <template x-for="feature in pkg.features" :key="feature">
                                <li x-text="feature"></li>
                            </template>
                        </ul>
                    </div>
                </template>
                <p class="placeholder" x-show="!$store.quote.coverage || !$store.quote.style">
                    Select a coverage and style above to see packages.
                </p>
            </div>
        `,Alpine.initTree(e));let t=document.getElementById("addons-container");t&&!t.hasChildNodes()&&(t.innerHTML=`
            <div id="addons" x-data>
                <p class="addons-selected-package" x-text="$store.quote.selectedPackage?.label"></p>
                <h3>Select optional add-ons</h3>
                <template x-for="addon in $store.quote.selectedPackage?.addons ?? []" :key="addon.id">
                    <div class="addon-row" :class="{ 'addon-row--quantity': addon.type === 'quantity' }">
                        <label>
                            <input type="checkbox" x-model="$store.quote.addonState[addon.id].checked">
                            <span x-text="\`\${addon.label} ($\${$store.quote.formatNumber(addon.price)} + GST\${addon.unit ? ' ' + addon.unit : ''})\`"></span>
                        </label>
                        <div class="addon-row__qty" x-show="addon.type === 'quantity' && $store.quote.addonState[addon.id].checked">
                            <label>How many musicians would you like to add?</label>
                            <select x-model="$store.quote.addonState[addon.id].qty">
                                <option value="">Select number</option>
                                <template x-for="n in addon.max" :key="n">
                                    <option :value="n" x-text="n"></option>
                                </template>
                            </select>
                        </div>
                    </div>
                </template>
                <div class="total-box">
                    <div>Estimated total:</div>
                    <div class="amount"><span x-text="'$' + $store.quote.formatNumber($store.quote.total)"></span> <span>+ GST</span></div>
                </div>
            </div>
        `,Alpine.initTree(t));let n=document.getElementById("selection-summary-container");n&&!n.hasChildNodes()&&(n.innerHTML=`
                <div id="selection-summary" x-data>
                    <div class="selection-summary__left">
                        <h3>Selection summary</h3>
                        <ul class="summary-list">
                            <li><span x-text="\`\${$store.quote.coverageLabel} + \${$store.quote.styleLabel}\`"></span></li>
                            <li><span x-text="$store.quote.selectedPackage?.label" class="package-label"></span></li>
                        </ul>
                        <template x-if="$store.quote.hasSelectedAddons">
                            <div class="selection-summary__addons">
                                <p class="summary-subtitle">Optional Add-ons</p>
                                <ul class="summary-list">
                                    <template x-for="line in $store.quote.addonSummaryLines" :key="line.id">
                                        <li><span x-text="line.text"></span></li>
                                    </template>
                                </ul>
                            </div>
                        </template>
                    </div>
                    <div class="selection-summary__total">
                        <div>Approximate total</div>
                        <div class="amount"><span x-text="'$' + $store.quote.formatNumber($store.quote.total)"></span> <span>+ GST</span></div>
                    </div>
                </div>
            `,Alpine.initTree(n))}document.addEventListener("alpine:initialized",()=>{s();let e=null,t=f=>f.map(d=>`${d.coverage}|${d.style}|${d.label}`).join(",");if(Alpine.effect(()=>{var i,a;let f=(a=(i=Alpine.store("quote"))==null?void 0:i.visiblePackages)!=null?a:[],d=t(f);if(d===e)return;e=d;let c=document.getElementById("cards-container");if(!c||!c.hasChildNodes())return;let g=c.offsetHeight;g>0&&(c.style.minHeight=`${g}px`),c.innerHTML="",s(),c.classList.remove("cards--entering"),c.offsetWidth,c.classList.add("cards--entering"),requestAnimationFrame(()=>{c.style.minHeight=""})}),!o)return;let n=!1,l=!1;new MutationObserver(()=>{l||n||(n=!0,requestAnimationFrame(()=>{n=!1,l=!0;try{s()}finally{l=!1}}))}).observe(document.documentElement,{childList:!0,subtree:!0})})}var A={nav:q,store:S,bridge:x,inject:_};for(let[o,s]of Object.entries(A))try{s()}catch(e){console.error(`[HH Quote Builder] Section "${o}" failed:`,e)}})();

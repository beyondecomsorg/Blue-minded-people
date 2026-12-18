import { Component } from '@theme/component';
import { VariantSelectedEvent, VariantUpdateEvent } from '@theme/events';
import { morph, MORPH_OPTIONS } from '@theme/morph';
import { OverflowList } from '@theme/overflow-list';
import { yieldToMainThread, getViewParameterValue, ResizeNotifier } from '@theme/utilities';

/**
 * @typedef {object} VariantPickerRefs
 * @property {HTMLFieldSetElement[]} fieldsets - The fieldset elements.
 * @property {HTMLElement} [overflowList] - The overflow list element.
 */

/**
 * Variant SKUs that should display the size recommendation message.
 * Sourced from Sheet1 (157 Regular Fit Shirt SKUs).
 */
const SIZE_RECOMMENDATION_SKUS = new Set(
  [
    "B2SHSLRG1164-BLK-S",
    "B2SHSLRG1164-BLK-M",
    "B2SHSLRG1164-BLK-L",
    "B2SHSLRG1164-BLK-XL",
    "B2SHSLRG1164-BLK-XXL",
    "B2SHCHRG1203-BLK-S",
    "B2SHCHRG1203-BLK-M",
    "B2SHCHRG1203-BLK-L",
    "B2SHCHRG1203-BLK-XL",
    "B2SHCHRG1203-BLK-XXL",
    "B2SHCHRG1203-WH-S",
    "B2SHCHRG1203-WH-M",
    "B2SHCHRG1203-WH-L",
    "B2SHCHRG1203-WH-XL",
    "B2SHCHRG1203-WH-XXL",
    "B2SHDNRG1110-IND-S",
    "B2SHDNRG1110-IND-M",
    "B2SHDNRG1110-IND-L",
    "B2SHDNRG1110-IND-XL",
    "B2SHDNRG1110-IND-XXL",
    "B2SHDNRG1109-OLVGRV-S",
    "B2SHDNRG1109-OLVGRV-M",
    "B2SHDNRG1109-OLVGRV-L",
    "B2SHDNRG1109-OLVGRV-XL",
    "B2SHDNRG1109-OLVGRV-XXL",
    "B2SHCHRG1124-MIDBSB-S",
    "B2SHCHRG1124-MIDBSB-M",
    "B2SHCHRG1124-MIDBSB-L",
    "B2SHCHRG1124-MIDBSB-XL",
    "B2SHCHRG1124-MIDBSB-XXL",
    "B2SHCHRG1122-RDSLGR-S",
    "B2SHCHRG1122-RDSLGR-M",
    "B2SHCHRG1122-RDSLGR-L",
    "B2SHCHRG1122-RDSLGR-XL",
    "B2SHCHRG1122-RDSLGR-XXL",
    "B2SHCHRG1188-RED-S",
    "B2SHCHRG1188-RED-M",
    "B2SHCHRG1188-RED-L",
    "B2SHCHRG1188-RED-XL",
    "B2SHCHRG1188-RED-XXL",
    "B2SHSLRG1111-WH-S",
    "B2SHSLRG1111-WH-M",
    "B2SHSLRG1111-WH-L",
    "B2SHSLRG1111-WH-XL",
    "B2SHSLRG1111-WH-XXL",
    "B2SHSTRG1183-GRYBK-S",
    "B2SHSTRG1183-GRYBK-M",
    "B2SHSTRG1183-GRYBK-L",
    "B2SHSTRG1183-GRYBK-XL",
    "B2SHSTRG1183-GRYBK-XXL",
    "B2SHSTRG1183-FDGRN-S",
    "B2SHSTRG1183-FDGRN-M",
    "B2SHSTRG1183-FDGRN-L",
    "B2SHSTRG1183-FDGRN-XL",
    "B2SHSTRG1183-FDGRN-XXL",
    "B2SHSTRG1178-LTGRY-S",
    "B2SHSTRG1178-LTGRY-M",
    "B2SHSTRG1178-LTGRY-L",
    "B2SHSTRG1178-LTGRY-XL",
    "B2SHSTRG1178-LTGRY-XXL",
    "B2SHSLRG1164-CREAM-S",
    "B2SHSLRG1164-CREAM-M",
    "B2SHSLRG1164-CREAM-L",
    "B2SHSLRG1164-CREAM-XL",
    "B2SHSLRG1164-CREAM-XXL",
    "B2SHPRRG1153-GRYCHBR-S",
    "B2SHPRRG1153-GRYCHBR-M",
    "B2SHPRRG1153-GRYCHBR-L",
    "B2SHPRRG1153-GRYCHBR-XL",
    "B2SHPRRG1153-GRYCHBR-XXL",
    "B2SHPRRG1149-OCNFM-S",
    "B2SHPRRG1149-OCNFM-M",
    "B2SHPRRG1149-OCNFM-L",
    "B2SHPRRG1149-OCNFM-XL",
    "B2SHPRRG1149-OCNFM-XXL",
    "B2SHPRRG1147-BKWHT-S",
    "B2SHPRRG1147-BKWHT-M",
    "B2SHPRRG1147-BKWHT-L",
    "B2SHPRRG1147-BKWHT-XL",
    "B2SHPRRG1147-BKWHT-XXL",
    "B2SHSTRG1133WHTMLTIPRNTSTRPS",
    "B2SHSTRG1133WHTMLTIPRNTSTRPM",
    "B2SHSTRG1133WHTMLTPRNTSTRPL",
    "B2SHSTRG1133WHTMLTPRNTSTRPXL",
    "B2SHSTRG1133WHTMLTPRNSTRPXXL",
    "B2SHSTRG1133WHTMLTPRNSTRP3XL",
    "B2SHSTRG1130BLACKS",
    "B2SHSTRG1130BLACKM",
    "B2SHSTRG1130BLACKL",
    "B2SHSTRG1130BLACKXL",
    "B2SHSTRG1130BLACKXXL",
    "B2SHSTRG1130BLACK3XL",
    "B2SHSTRG1130OFF-WHITES",
    "B2SHSTRG1130OFF-WHITEM",
    "B2SHSTRG1130OFF-WHITEL",
    "B2SHSTRG1130OFF-WHITEXL",
    "B2SHSTRG1130OFF-WHITEXXL",
    "B2SHSTRG1130-OFFWHT-3XL",
    "B2SHSLRG1119ROSETANS",
    "B2SHSLRG1119ROSETANM",
    "B2SHSLRG1119ROSETANL",
    "B2SHSLRG1119ROSETANXL",
    "B2SHSLRG1119ROSETANXXL",
    "B2SHSLRG1119ROSETAN3XL",
    "B2SHSLRG1119OLIVEGREENM",
    "B2SHSLRG1119OLIVEGREENL",
    "B2SHSLRG1119OLIVEGREENXL",
    "B2SHSLRG1119OLIVEGREENXXL",
    "B2SHSLRG1119OLIVEGREEN3XL",
    "B2SHPRRG1135WHITEEMBROIDERYS",
    "B2SHPRRG1135WHITEEMBROIDERYM",
    "B2SHPRRG1135WHITEEMBROIDERYL",
    "B2SHPRRG1135WHTEMBROIDERYXL",
    "B2SHPRRG1135WHTEMBROIDERYXXL",
    "B2SHPRRG1135WHTEMBROIDERY3XL",
    "B2SHPRRG1116WHITEAOPS",
    "B2SHPRRG1116WHITEAOPM",
    "B2SHPRRG1116WHITEAOPL",
    "B2SHPRRG1116WHITEAOPXL",
    "B2SHPRRG1116WHITEAOPXXL",
    "B2SHPRRG1116WHITEAOP3XL",
    "B2SHPRRG1050OFFWHTMULTIAOPS",
    "B2SHPRRG1050OFFWHTMULTIAOPM",
    "B2SHPRRG1050OFFWHTMULTIAOPL",
    "B2SHPRRG1050OFFWHTMULTIAOPXL",
    "B2SHPRRG1050OFFWHTMLTIAOPXXL",
    "B2SHPRRG1050OFFWHTMLTIAOP3XL",
    "B2SHPRRG1006OFFWHITEPINKAOPS",
    "B2SHPRRG1006OFFWHITEPINKAOPM",
    "B2SHPRRG1006OFFWHITEPINKAOPL",
    "B2SHPRRG1006OFFWHITEPNKAOPXL",
    "B2SHPRRG1006OFFWHTPNKAOPXXL",
    "B2SHPRRG1006OFFWHTPNKAOP3XL",
    "B2SHDNRG1105LIGHTBLUES",
    "B2SHDNRG1105LIGHTBLUEM",
    "B2SHDNRG1105LIGHTBLUEL",
    "B2SHDNRG1105LIGHTBLUEXL",
    "B2SHDNRG1105LIGHTBLUEXXL",
    "B2SHDNRG1105LIGHTBLUE3XL",
    "B2SHCHRG1129ORANGECKSS",
    "B2SHCHRG1129ORANGECKSM",
    "B2SHCHRG1129ORANGECKSL",
    "B2SHCHRG1129ORANGECKSXL",
    "B2SHCHRG1129ORANGECKSXXL",
    "B2SHCHRG1129ORANGECKS3XL",
    "B2SHCHRG1123REDMULTICHECKSS",
    "B2SHCHRG1123REDMULTICHECKSM",
    "B2SHCHRG1123REDMULTICHECKSL",
    "B2SHCHRG1123REDMULTICHECKSXL",
    "B2SHCHRG1123REDMULTICKSXXL",
    "B2SHCHRG1123-RDMCKS-3XL",
    "B2SHCHRG1123GREENMULTIS",
    "B2SHCHRG1123GREENMULTIM",
    "B2SHCHRG1123GREENMULTIL",
    "B2SHCHRG1123GREENMULTIXL",
    "B2SHCHRG1123GREENMULTIXXL",
    "B2SHCHRG1123GREENMULTI3XL"
  ]
);

/**
 * A custom element that manages a variant picker.
 *
 * @template {import('@theme/component').Refs} [TRefs=VariantPickerRefs]
 * @extends Component<TRefs>
 */
export default class VariantPicker extends Component {
  /** @type {string | undefined} */
  #pendingRequestUrl;

  /** @type {AbortController | undefined} */
  #abortController;

  /** @type {number[][]} */
  #checkedIndices = [];

  /** @type {HTMLInputElement[][]} */
  #radios = [];

  #resizeObserver = new ResizeNotifier(() => this.updateVariantPickerCss());

  initRadiosAndCheckedIndices() {
    this.#radios = [];
    this.#checkedIndices = [];
    const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);

    fieldsets.forEach((fieldset) => {
      const radios = Array.from(fieldset?.querySelectorAll('input') ?? []);
      this.#radios.push(radios);

      const initialCheckedIndex = radios.findIndex((radio) => radio.dataset.currentChecked === 'true' || radio.checked);
      this.#checkedIndices.push(initialCheckedIndex !== -1 ? [initialCheckedIndex] : []);
    });
  }

  initSizeChart() {
    const trigger = this.querySelector('[data-size-chart-trigger]');
    const dialog = this.querySelector('.size-chart-modal');

    if (!trigger || !dialog) return;

    const formatMeasurement = (val) => {
      const num = parseFloat(val);
      if (isNaN(num)) return val;
      return Number(num.toFixed(2));
    };

    const normalizeUnit = (u, fallback = 'CM') => {
      const s = String(u || '').trim().toLowerCase();
      if (!s) return fallback;
      if (['cm', 'cms', 'cm.', 'centimeter', 'centimeters', 'centimetre', 'centimetres'].includes(s)) {
        return 'CM';
      }
      if (['in', 'inch', 'inches', '"'].includes(s)) {
        return 'Inches';
      }
      return fallback;
    };

    // Determine the source unit
    const shirtScript = this.querySelector('.shirt-size-chart-data');
    const bottomScript = this.querySelector('.bottom-size-chart-data');
    let sourceUnit = 'CM'; // default

    if (shirtScript && shirtScript.textContent.trim()) {
      try {
        const shirtData = JSON.parse(shirtScript.textContent);
        if (shirtData && shirtData.unit) {
          sourceUnit = shirtData.unit;
        }
      } catch (e) {
        console.error('Error parsing shirt size chart JSON:', e);
      }
    }

    if (bottomScript && bottomScript.textContent.trim()) {
      try {
        const bottomData = JSON.parse(bottomScript.textContent);
        if (bottomData && bottomData.unit) {
          sourceUnit = bottomData.unit;
        } else if (bottomData && Array.isArray(bottomData.fits) && bottomData.fits.length > 0 && bottomData.fits[0].unit) {
          sourceUnit = bottomData.fits[0].unit;
        }
      } catch (e) {
        console.error('Error parsing bottom size chart JSON:', e);
      }
    }

    const detectLikelyCm = (rows, headers = []) => {
      if (!Array.isArray(rows) || rows.length === 0) return false;
      for (const row of rows) {
        let label = '';
        let vals = [];
        if (Array.isArray(row)) {
          label = String(row[0] || '').toLowerCase();
          vals = row.slice(1);
        } else if (row && typeof row === 'object') {
          const keys = headers.length ? headers : Object.keys(row);
          label = String(row[keys[0]] || '').toLowerCase();
          vals = keys.slice(1).map(k => row[k]);
        }
        const nums = vals.map(v => parseFloat(v)).filter(n => !isNaN(n));
        if (nums.some(n => n >= 55)) return true;
        if (/(shoulder|body\s*length|garment\s*length|sleeve|inseam)/.test(label) && nums.some(n => n >= 40)) {
          return true;
        }
      }
      return false;
    };

    const sourceUnitNormalized = normalizeUnit(sourceUnit, 'CM');

    // --- Dynamic Size Chart Rendering start ---
    const dynamicContainer = dialog.querySelector('.size-chart-dynamic-tables');

    if (dynamicContainer) {
      dynamicContainer.innerHTML = '';
      
      let shirtData = null;
      let bottomData = null;

      if (shirtScript && shirtScript.textContent.trim()) {
        try {
          shirtData = JSON.parse(shirtScript.textContent);
        } catch (e) {
          console.error('Error parsing shirt size chart JSON:', e);
        }
      }

      if (bottomScript && bottomScript.textContent.trim()) {
        try {
          bottomData = JSON.parse(bottomScript.textContent);
        } catch (e) {
          console.error('Error parsing bottom size chart JSON:', e);
        }
      }

      const helper_renderShirtTable = (data, container) => {
        if (!data) return;
        
        let title = "";
        let unit = "cm";
        let headers = [];
        let rows = [];
        
        if (Array.isArray(data)) {
          rows = data;
          if (rows.length > 0) {
            headers = Object.keys(rows[0]);
          }
        } else {
          title = data.title || data.fit || data.fit_name || data.name || "";
          unit = data.unit || "cm";

          if (Array.isArray(data.headers) && Array.isArray(data.rows)) {
            headers = data.headers;
            rows = data.rows;
          } else if (Array.isArray(data.sizes) && data.measurements) {
            headers = ["Measurement", ...data.sizes];
            if (Array.isArray(data.measurements)) {
              data.measurements.forEach(m => {
                const rowValues = m.values && !Array.isArray(m.values) && typeof m.values === 'object'
                  ? data.sizes.map(s => m.values[s] ?? '')
                  : Array.isArray(m.values)
                    ? m.values
                    : data.sizes.map(s => m[s] ?? '');
                rows.push([m.name || m.measurement || m.label || "", ...rowValues]);
              });
            } else if (typeof data.measurements === 'object') {
              Object.keys(data.measurements).forEach(mName => {
                const mVal = data.measurements[mName];
                if (Array.isArray(mVal)) {
                  rows.push([mName, ...mVal]);
                } else if (mVal && typeof mVal === 'object') {
                  rows.push([mName, ...data.sizes.map(s => mVal[s] ?? '')]);
                }
              });
            }
          } else if (Array.isArray(data.rows)) {
            if (data.rows.length > 0 && Array.isArray(data.rows[0])) {
              headers = data.headers || [];
              rows = data.rows;
            } else if (data.rows.length > 0 && typeof data.rows[0] === 'object') {
              rows = data.rows;
              headers = Object.keys(rows[0]);
            }
          } else if (Array.isArray(data.data)) {
            rows = data.data;
            if (rows.length > 0) {
              if (Array.isArray(rows[0])) {
                headers = data.headers || [];
              } else {
                headers = Object.keys(rows[0]);
              }
            }
          }
        }
        
        if (headers.length === 0 && rows.length > 0) {
          if (Array.isArray(rows[0])) {
            headers = ["Size"];
            for (let i = 1; i < rows[0].length; i++) {
              headers.push(`Header ${i}`);
            }
          } else {
            headers = Object.keys(rows[0]);
          }
        }

        let localUnitNormalized = normalizeUnit(unit, 'CM');
        if (localUnitNormalized === 'Inches' && detectLikelyCm(rows, headers)) {
          localUnitNormalized = 'CM';
        }

        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'size-chart-dynamic-section shirt-section';
        
        if (title) {
          const titleEl = document.createElement('h4');
          titleEl.className = 'size-chart-fit-title';
          titleEl.textContent = title;
          sectionDiv.appendChild(titleEl);
        }
        
        const tableContainer = document.createElement('div');
        tableContainer.className = 'size-chart-modal__table-container';
        
        const table = document.createElement('table');
        table.className = 'size-chart-table';
        
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headers.forEach(h => {
          const th = document.createElement('th');
          th.textContent = h;
          headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        const tbody = document.createElement('tbody');
        rows.forEach(row => {
          const tr = document.createElement('tr');
          if (Array.isArray(row)) {
            row.forEach((val, idx) => {
              const td = document.createElement('td');
              if (idx > 0) {
                td.className = 'size-val';
                td.setAttribute('data-original-val', val);
                td.setAttribute('data-original-unit', localUnitNormalized);
              }
              td.textContent = val;
              tr.appendChild(td);
            });
          } else {
            headers.forEach((h, idx) => {
              const td = document.createElement('td');
              if (idx > 0) {
                td.className = 'size-val';
                td.setAttribute('data-original-val', row[h]);
                td.setAttribute('data-original-unit', localUnitNormalized);
              }
              td.textContent = row[h];
              tr.appendChild(td);
            });
          }
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        tableContainer.appendChild(table);
        sectionDiv.appendChild(tableContainer);
        
        const unitText = document.createElement('p');
        unitText.className = 'size-chart-unit-text';
        unitText.style.fontSize = '12px';
        unitText.style.color = 'var(--color-foreground-secondary, #666)';
        unitText.style.marginTop = '8px';
        unitText.style.marginBottom = '0';
        // unitText.textContent = `Measurements in ${unit}`;
        unitText.textContent = ``;
        sectionDiv.appendChild(unitText);
        
        container.appendChild(sectionDiv);
      };

      const helper_renderBottomTable = (data, container) => {
        if (!data) return;
        
        let fits = [];
        let globalUnit = "cm";

        if (typeof data === 'object' && !Array.isArray(data)) {
          globalUnit = data.unit || "cm";
          if ((Array.isArray(data.headers) && Array.isArray(data.rows)) || (Array.isArray(data.sizes) && data.measurements)) {
            fits = [data];
          } else if (Array.isArray(data.fits)) {
            fits = data.fits;
          } else {
            // Fallback for previous structure
            Object.keys(data).forEach(key => {
              if (key !== 'unit' && key !== 'title' && key !== 'headers' && key !== 'rows' && key !== 'sizes' && key !== 'measurements' && data[key] && typeof data[key] === 'object' && (data[key].rows || data[key].measurements || Array.isArray(data[key]))) {
                fits.push({
                  title: key,
                  ...data[key]
                });
              }
            });
          }
        } else if (Array.isArray(data)) {
          fits = data;
        }

        const bottomContainer = document.createElement('div');
        bottomContainer.className = 'size-chart-bottom-container';
        bottomContainer.style.display = 'flex';
        bottomContainer.style.flexDirection = 'column';
        bottomContainer.style.gap = '20px';
        bottomContainer.style.width = '100%';

        fits.forEach(fit => {
          let fitTitle = fit.name || fit.title || fit.fit || fit.fit_name || "";
          let headers = [];
          let rows = [];
          
          if (Array.isArray(fit.headers)) {
            headers = fit.headers;
            if (Array.isArray(fit.rows)) {
              rows = fit.rows;
            }
          } else if (Array.isArray(fit.sizes)) {
            headers = ["Measurement", ...fit.sizes];
            if (fit.measurements) {
              if (Array.isArray(fit.measurements)) {
                fit.measurements.forEach(m => {
                  const rowValues = m.values && !Array.isArray(m.values) && typeof m.values === 'object'
                    ? fit.sizes.map(s => m.values[s] ?? '')
                    : Array.isArray(m.values)
                      ? m.values
                      : fit.sizes.map(s => m[s] ?? '');
                  rows.push([m.name || m.measurement || m.label || "", ...rowValues]);
                });
              } else if (typeof fit.measurements === 'object') {
                Object.keys(fit.measurements).forEach(mName => {
                  const mVal = fit.measurements[mName];
                  if (Array.isArray(mVal)) {
                    rows.push([mName, ...mVal]);
                  } else if (mVal && typeof mVal === 'object') {
                    rows.push([mName, ...fit.sizes.map(s => mVal[s] ?? '')]);
                  }
                });
              }
            }
          } else if (Array.isArray(fit.rows)) {
            if (fit.rows.length > 0) {
              headers = Object.keys(fit.rows[0]);
              rows = fit.rows;
            }
          } else if (Array.isArray(fit)) {
            rows = fit;
            if (rows.length > 0) {
              headers = Object.keys(rows[0]);
            }
          }
          
          if (headers.length === 0 && rows.length > 0) {
            if (Array.isArray(rows[0])) {
              headers = ["Measurement"];
              for (let i = 1; i < rows[0].length; i++) {
                headers.push(`Size ${i}`);
              }
            } else {
              headers = Object.keys(rows[0]);
            }
          }
          
          let fitUnit = fit.unit || globalUnit;
          let localUnitNormalized = normalizeUnit(fitUnit, 'CM');
          if (localUnitNormalized === 'Inches' && detectLikelyCm(rows, headers)) {
            localUnitNormalized = 'CM';
          }

          const sectionDiv = document.createElement('div');
          sectionDiv.className = 'size-chart-dynamic-section bottom-fit-section';
          
          if (fitTitle) {
            const titleEl = document.createElement('h4');
            titleEl.className = 'size-chart-fit-title';
            titleEl.textContent = fitTitle;
            sectionDiv.appendChild(titleEl);
          }
          
          const tableContainer = document.createElement('div');
          tableContainer.className = 'size-chart-modal__table-container';
          
          const table = document.createElement('table');
          table.className = 'size-chart-table';
          
          const thead = document.createElement('thead');
          const headerRow = document.createElement('tr');
          headers.forEach(h => {
            const th = document.createElement('th');
            th.textContent = h;
            headerRow.appendChild(th);
          });
          thead.appendChild(headerRow);
          table.appendChild(thead);
          
          const tbody = document.createElement('tbody');
          rows.forEach(row => {
            const tr = document.createElement('tr');
            if (Array.isArray(row)) {
              row.forEach((val, idx) => {
                const td = document.createElement('td');
                if (idx > 0) {
                  td.className = 'size-val';
                  td.setAttribute('data-original-val', val);
                  td.setAttribute('data-original-unit', localUnitNormalized);
                }
                td.textContent = val;
                tr.appendChild(td);
              });
            } else {
              headers.forEach((h, idx) => {
                const td = document.createElement('td');
                if (idx > 0) {
                  td.className = 'size-val';
                  td.setAttribute('data-original-val', row[h]);
                  td.setAttribute('data-original-unit', localUnitNormalized);
                }
                td.textContent = row[h];
                tr.appendChild(td);
              });
            }
            tbody.appendChild(tr);
          });
          table.appendChild(tbody);
          tableContainer.appendChild(table);
          sectionDiv.appendChild(tableContainer);
          
          bottomContainer.appendChild(sectionDiv);
        });

        container.appendChild(bottomContainer);

        // Display the unit only once at the bottom of the container
        const unitText = document.createElement('p');
        unitText.className = 'size-chart-unit-text';
        unitText.style.fontSize = '12px';
        unitText.style.color = 'var(--color-foreground-secondary, #666)';
        unitText.style.marginTop = '8px';
        unitText.style.marginBottom = '0';
        unitText.textContent = `Measurements in ${globalUnit}`;
        container.appendChild(unitText);
      };

      const fitCmScript = this.querySelector('.fit-size-chart-cm-data');
      const fitInchScript = this.querySelector('.fit-size-chart-inch-data');
      let fitCmData = null;
      let fitInchData = null;

      if (fitCmScript && fitCmScript.textContent.trim()) {
        try {
          fitCmData = JSON.parse(fitCmScript.textContent);
        } catch (e) {
          console.error('Error parsing fit CM size chart JSON:', e);
        }
      }

      if (fitInchScript && fitInchScript.textContent.trim()) {
        try {
          fitInchData = JSON.parse(fitInchScript.textContent);
        } catch (e) {
          console.error('Error parsing fit Inches size chart JSON:', e);
        }
      }

      if (fitCmData || fitInchData) {
        const primaryData = fitCmData || fitInchData;
        const headers = Array.isArray(primaryData.headers) ? primaryData.headers : [];
        const cmRows = fitCmData && Array.isArray(fitCmData.rows) ? fitCmData.rows : [];
        const inchRows = fitInchData && Array.isArray(fitInchData.rows) ? fitInchData.rows : [];
        const rows = cmRows.length ? cmRows : inchRows;
        const fitTitle = primaryData.title || '';

        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'size-chart-dynamic-section fit-customizer-section';

        if (fitTitle) {
          const titleEl = document.createElement('h4');
          titleEl.className = 'size-chart-fit-title';
          titleEl.textContent = fitTitle;
          sectionDiv.appendChild(titleEl);
        }

        const tableContainer = document.createElement('div');
        tableContainer.className = 'size-chart-modal__table-container';

        const table = document.createElement('table');
        table.className = 'size-chart-table';

        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headers.forEach(h => {
          const th = document.createElement('th');
          th.textContent = h;
          headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        rows.forEach((row, rIdx) => {
          const tr = document.createElement('tr');
          const cmRow = cmRows[rIdx] || [];
          const inchRow = inchRows[rIdx] || [];
          row.forEach((val, cIdx) => {
            const td = document.createElement('td');
            if (cIdx > 0) {
              td.className = 'size-val';
              td.dataset.exact = 'true';
              if (cmRow[cIdx] !== undefined) td.dataset.cm = String(cmRow[cIdx]);
              if (inchRow[cIdx] !== undefined) td.dataset.inch = String(inchRow[cIdx]);
              if (cmRow[cIdx] === undefined && inchRow[cIdx] !== undefined) {
                td.setAttribute('data-original-val', inchRow[cIdx]);
                td.setAttribute('data-original-unit', 'Inches');
              } else if (inchRow[cIdx] === undefined && cmRow[cIdx] !== undefined) {
                td.setAttribute('data-original-val', cmRow[cIdx]);
                td.setAttribute('data-original-unit', 'CM');
              }
            }
            td.textContent = val;
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        tableContainer.appendChild(table);
        sectionDiv.appendChild(tableContainer);

        const unitText = document.createElement('p');
        unitText.className = 'size-chart-unit-text';
        unitText.style.fontSize = '12px';
        unitText.style.color = 'var(--color-foreground-secondary, #666)';
        unitText.style.marginTop = '8px';
        unitText.style.marginBottom = '0';
        unitText.textContent = '';
        sectionDiv.appendChild(unitText);

        dynamicContainer.appendChild(sectionDiv);
      } else {
        if (shirtData) {
          helper_renderShirtTable(shirtData, dynamicContainer);
        }
        if (bottomData) {
          helper_renderBottomTable(bottomData, dynamicContainer);
        }
      }
    }
    // --- Dynamic Size Chart Rendering end ---

    const updateSizeChartUnits = (targetUnit) => {
      const cells = dialog.querySelectorAll('.size-val');
      cells.forEach(td => {
        if (td.dataset.inch || td.dataset.cm) {
          if (targetUnit.toLowerCase() === 'inches') {
            if (td.dataset.inch !== undefined) {
              td.textContent = td.dataset.exact === 'true' ? td.dataset.inch : formatMeasurement(td.dataset.inch);
            }
          } else {
            if (td.dataset.cm !== undefined) {
              td.textContent = td.dataset.exact === 'true' ? td.dataset.cm : formatMeasurement(td.dataset.cm);
            }
          }
        } else {
          const origValStr = td.getAttribute('data-original-val');
          const origUnit = td.getAttribute('data-original-unit');
          if (origValStr !== null && origUnit) {
            const origVal = parseFloat(origValStr);
            if (!isNaN(origVal)) {
              if (origUnit.toLowerCase() === targetUnit.toLowerCase()) {
                td.textContent = formatMeasurement(origVal);
              } else {
                if (origUnit.toLowerCase() === 'inches' || origUnit.toLowerCase() === 'inch' || origUnit.toLowerCase() === 'in') {
                  td.textContent = formatMeasurement(origVal * 2.54);
                } else {
                  td.textContent = Math.round(origVal / 2.54);
                }
              }
            } else {
              td.textContent = origValStr;
            }
          }
        }
      });

      const buttons = dialog.querySelectorAll('.size-chart-unit-btn');
      buttons.forEach(btn => {
        if (btn.dataset.unit.toLowerCase() === targetUnit.toLowerCase()) {
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
        } else {
          btn.classList.remove('active');
          btn.setAttribute('aria-selected', 'false');
        }
      });

      const unitTexts = dialog.querySelectorAll('.size-chart-unit-text');
      unitTexts.forEach(ut => {
        ut.textContent = `Measurements in ${targetUnit}`;
      });
    };

    const unitButtons = dialog.querySelectorAll('.size-chart-unit-btn');
    unitButtons.forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const targetUnit = btn.dataset.unit;
        updateSizeChartUnits(targetUnit);
      };
    });

    // Initialize display with actual rendered source unit (Theme Customizer default or metafield unit)
    const customizerDefaultUnit = dynamicContainer?.dataset?.defaultUnit;
    const hasCustomizerChart = Boolean(dialog.querySelector('.fit-customizer-section'));
    const firstDynamicCell = dialog.querySelector('.size-chart-dynamic-tables .size-val[data-original-unit]');
    const initialUnit = hasCustomizerChart
      ? (customizerDefaultUnit || 'CM')
      : (firstDynamicCell ? firstDynamicCell.getAttribute('data-original-unit') : sourceUnitNormalized);
    updateSizeChartUnits(initialUnit);

    if (this._openModalHandler) {
      trigger.removeEventListener('click', this._openModalHandler);
    }

    this._openModalHandler = () => {
      dialog.classList.remove('dialog-closing');
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      const closeBtn = dialog.querySelector('.size-chart-modal__close-btn');
      if (closeBtn) closeBtn.focus();
    };

    trigger.addEventListener('click', this._openModalHandler);

    const closeButtons = dialog.querySelectorAll('[data-size-chart-close]');

    const closeModal = () => {
      dialog.classList.add('dialog-closing');
      
      const handleTransitionEnd = () => {
        dialog.close();
        dialog.classList.remove('dialog-closing');
        document.body.style.overflow = '';
        trigger.focus();
        dialog.removeEventListener('animationend', handleTransitionEnd);
        dialog.removeEventListener('transitionend', handleTransitionEnd);
      };
      
      dialog.addEventListener('animationend', handleTransitionEnd);
      dialog.addEventListener('transitionend', handleTransitionEnd);
      
      // Fallback in case transition fails to trigger
      setTimeout(() => {
        if (dialog.open && dialog.classList.contains('dialog-closing')) {
          dialog.close();
          dialog.classList.remove('dialog-closing');
          document.body.style.overflow = '';
          trigger.focus();
        }
      }, 350);
    };

    closeButtons.forEach(btn => {
      btn.onclick = closeModal;
    });

    dialog.onclick = (event) => {
      if (event.target === dialog) {
        closeModal();
      }
    };

    dialog.onclose = () => {
      document.body.style.overflow = '';
    };

    // Smooth exit animation on Escape key press
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeModal();
    });

    // Accessibility: Focus trap within modal
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const focusable = dialog.querySelectorAll('button, [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    });
  }

  connectedCallback() {
    super.connectedCallback();
    this._initTimeout = setTimeout(() => {
      this.initRadiosAndCheckedIndices();
      this.initSizeChart();
      this.updateInventoryStatus();
      this.updateSizeRecommendation();
    }, 0);

    this.addEventListener('change', this.variantChanged.bind(this));
    this.#resizeObserver.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._initTimeout) {
      clearTimeout(this._initTimeout);
    }
    this.#resizeObserver.disconnect();
    const trigger = this.querySelector('[data-size-chart-trigger]');
    if (trigger && this._openModalHandler) {
      trigger.removeEventListener('click', this._openModalHandler);
    }
  }

  /**
   * Handles the variant change event.
   * @param {Event} event - The variant change event.
   */
  variantChanged(event) {
    if (!(event.target instanceof HTMLElement)) return;

    const selectedOption =
      event.target instanceof HTMLSelectElement ? event.target.options[event.target.selectedIndex] : event.target;

    if (!selectedOption) return;

    this.updateSelectedOption(event.target);
    this.updateSizeRecommendation();
    this.dispatchEvent(new VariantSelectedEvent({
      id: selectedOption.dataset.optionValueId ?? '',
    }));

    const isOnProductPage =
      this.dataset.templateProductMatch === 'true' &&
      !event.target.closest('product-card') &&
      !event.target.closest('quick-add-dialog');

    // Morph the entire main content for combined listings child products, because changing the product
    // might also change other sections depending on recommendations, metafields, etc.
    const currentUrl = this.dataset.productUrl?.split('?')[0];
    const newUrl = selectedOption.dataset.connectedProductUrl;
    const loadsNewProduct = isOnProductPage && !!newUrl && newUrl !== currentUrl;
    const isOnFeaturedProductSection = Boolean(this.closest('featured-product-information'));

    const morphElementSelector = loadsNewProduct
      ? 'main'
      : isOnFeaturedProductSection
      ? 'featured-product-information'
      : undefined;

    this.fetchUpdatedSection(this.buildRequestUrl(selectedOption), morphElementSelector);

    const url = new URL(window.location.href);

    const variantId = selectedOption.dataset.variantId || null;

    if (isOnProductPage) {
      if (variantId) {
        url.searchParams.set('variant', variantId);
      } else {
        url.searchParams.delete('variant');
      }
    }

    // Change the path if the option is connected to another product via combined listing.
    if (loadsNewProduct) {
      url.pathname = newUrl;
    }

    if (url.href !== window.location.href) {
      yieldToMainThread().then(() => {
        history.replaceState({}, '', url.toString());
      });
    }

    this.updateInventoryStatus();
  }

  updateInventoryStatus() {
    const selectedVariantId = this.dataset.selectedVariantId || 
      this.querySelector('input[type="radio"]:checked')?.dataset.variantId || 
      this.querySelector('select.variant-option__select')?.value;

    const inventoryJsonElement = this.querySelector('[data-variant-inventory-json]');
    const statusElement = this.querySelector('[data-variant-inventory-status]');
    if (!inventoryJsonElement || !statusElement) return;

    try {
      const inventoryData = JSON.parse(inventoryJsonElement.textContent);
      let variantData = inventoryData[selectedVariantId];
      
      if (!variantData) {
        const checkedInput = this.querySelector('input[type="radio"]:checked');
        if (checkedInput && checkedInput.dataset.variantId) {
          variantData = inventoryData[checkedInput.dataset.variantId];
        }
      }
      if (!variantData) {
        const activeSelect = this.querySelector('select.variant-option__select');
        if (activeSelect) {
          const selectedOption = activeSelect.options[activeSelect.selectedIndex];
          if (selectedOption && selectedOption.dataset.variantId) {
            variantData = inventoryData[selectedOption.dataset.variantId];
          }
        }
      }

      if (variantData && variantData.inventory_management === 'shopify') {
        const qty = variantData.inventory_quantity;
        const policy = variantData.inventory_policy;
        const textSpan = statusElement.querySelector('.inventory-status-text');

        if (qty <= 0 && policy === 'continue') {
          textSpan.textContent = 'In stock (backorder available)';
          statusElement.style.display = 'flex';
          statusElement.style.color = '#b87333';
        } else if (qty <= 0) {
          textSpan.textContent = 'Sold out';
          statusElement.style.display = 'flex';
          statusElement.style.color = '#888888';
        } else {
          statusElement.style.display = 'none';
        }
      } else {
        statusElement.style.display = 'none';
      }
    } catch (e) {
      console.error("Error parsing variant inventory data:", e);
    }
  }

  /**
   * @typedef {object} FieldsetMeasurements
   * @property {HTMLFieldSetElement} fieldset
   * @property {number | undefined} currentIndex
   * @property {number | undefined} previousIndex
   * @property {number | undefined} currentWidth
   * @property {number | undefined} previousWidth
   */

  /**
   * Gets measurements for a single fieldset (read phase).
   * @param {number} fieldsetIndex
   * @returns {FieldsetMeasurements | null}
   */
  #getFieldsetMeasurements(fieldsetIndex) {
    const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);
    const fieldset = fieldsets[fieldsetIndex];
    const checkedIndices = this.#checkedIndices[fieldsetIndex];
    const radios = this.#radios[fieldsetIndex];

    if (!radios || !checkedIndices || !fieldset) return null;

    const [currentIndex, previousIndex] = checkedIndices;

    return {
      fieldset,
      currentIndex,
      previousIndex,
      currentWidth: currentIndex !== undefined ? radios[currentIndex]?.parentElement?.offsetWidth : undefined,
      previousWidth: previousIndex !== undefined ? radios[previousIndex]?.parentElement?.offsetWidth : undefined,
    };
  }

  /**
   * Applies measurements to a fieldset (write phase).
   * @param {FieldsetMeasurements} measurements
   */
  #applyFieldsetMeasurements({ fieldset, currentWidth, previousWidth, currentIndex, previousIndex }) {
    if (currentWidth) {
      fieldset.style.setProperty('--pill-width-current', `${currentWidth}px`);
    } else if (currentIndex !== undefined) {
      fieldset.style.removeProperty('--pill-width-current');
    }

    if (previousWidth) {
      fieldset.style.setProperty('--pill-width-previous', `${previousWidth}px`);
    } else if (previousIndex !== undefined) {
      fieldset.style.removeProperty('--pill-width-previous');
    }
  }

  /**
   * Updates the fieldset CSS.
   * @param {number} fieldsetIndex - The fieldset index.
   */
  updateFieldsetCss(fieldsetIndex) {
    if (Number.isNaN(fieldsetIndex)) return;

    const measurements = this.#getFieldsetMeasurements(fieldsetIndex);
    if (measurements) {
      this.#applyFieldsetMeasurements(measurements);
    }
  }

  /**
   * Updates the selected option.
   * @param {string | Element} target - The target element.
   */
  updateSelectedOption(target) {
    if (typeof target === 'string') {
      const targetElement = this.querySelector(`[data-option-value-id="${target}"]`);

      if (!targetElement) throw new Error('Target element not found');

      target = targetElement;
    }

    if (target instanceof HTMLInputElement) {
      const fieldsetIndex = Number.parseInt(target.dataset.fieldsetIndex || '');
      const inputIndex = Number.parseInt(target.dataset.inputIndex || '');

      if (!Number.isNaN(fieldsetIndex) && !Number.isNaN(inputIndex)) {
        const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);
        const fieldset = fieldsets[fieldsetIndex];
        const checkedIndices = this.#checkedIndices[fieldsetIndex];
        const radios = this.#radios[fieldsetIndex];

        if (radios && checkedIndices && fieldset) {
          // Clear previous checked states
          const [currentIndex, previousIndex] = checkedIndices;

          if (currentIndex !== undefined && radios[currentIndex]) {
            radios[currentIndex].dataset.previousChecked = 'false';
          }
          if (previousIndex !== undefined && radios[previousIndex]) {
            radios[previousIndex].dataset.previousChecked = 'false';
          }

          // Update checked indices array - keep only the last 2 selections
          checkedIndices.unshift(inputIndex);
          checkedIndices.length = Math.min(checkedIndices.length, 2);

          // Update the new states
          const newCurrentIndex = checkedIndices[0]; // This is always inputIndex
          const newPreviousIndex = checkedIndices[1]; // This might be undefined

          // newCurrentIndex is guaranteed to exist since we just added it
          if (newCurrentIndex !== undefined && radios[newCurrentIndex]) {
            radios[newCurrentIndex].dataset.currentChecked = 'true';
          }

          if (newPreviousIndex !== undefined && radios[newPreviousIndex]) {
            radios[newPreviousIndex].dataset.previousChecked = 'true';
            radios[newPreviousIndex].dataset.currentChecked = 'false';
          }

          this.updateFieldsetCss(fieldsetIndex);
        }
      }
      target.checked = true;
    }

    if (target instanceof HTMLSelectElement) {
      const newValue = target.value;
      const newSelectedOption = Array.from(target.options).find((option) => option.value === newValue);

      if (!newSelectedOption) throw new Error('Option not found');

      for (const option of target.options) {
        option.removeAttribute('selected');
      }

      newSelectedOption.setAttribute('selected', 'selected');
    }
  }

  /**
   * Builds the request URL.
   * @param {HTMLElement} selectedOption - The selected option.
   * @param {string | null} [source] - The source.
   * @param {string[]} [sourceSelectedOptionsValues] - The source selected options values.
   * @returns {string} The request URL.
   */
  buildRequestUrl(selectedOption, source = null, sourceSelectedOptionsValues = []) {
    // this productUrl and pendingRequestUrl will be useful for the support of combined listing. It is used when a user changes variant quickly and those products are using separate URLs (combined listing).
    // We create a new URL and abort the previous fetch request if it's still pending.
    let productUrl = selectedOption.dataset.connectedProductUrl || this.#pendingRequestUrl || this.dataset.productUrl;
    this.#pendingRequestUrl = productUrl;
    const params = [];
    const viewParamValue = getViewParameterValue();

    // preserve view parameter, if it exists, for alternative product view testing
    if (viewParamValue) params.push(`view=${viewParamValue}`);

    if (this.selectedOptionsValues.length && !source) {
      params.push(`option_values=${this.selectedOptionsValues.join(',')}`);
    } else if (source === 'product-card') {
      if (this.selectedOptionsValues.length) {
        params.push(`option_values=${sourceSelectedOptionsValues.join(',')}`);
      } else {
        params.push(`option_values=${selectedOption.dataset.optionValueId}`);
      }
    }

    // If variant-picker is a child of some specific sections, we need to append section_id=xxxx to the URL
    const SECTION_ID_MAP = {
      'quick-add-component': 'section-rendering-product-card',
      'swatches-variant-picker-component': 'section-rendering-product-card',
      'featured-product-information': this.closest('featured-product-information')?.id,
    };

    const closestSectionId = /** @type {keyof typeof SECTION_ID_MAP} | undefined */ (
      Object.keys(SECTION_ID_MAP).find((sectionId) => this.closest(sectionId))
    );

    if (closestSectionId) {
      if (productUrl?.includes('?')) {
        productUrl = productUrl.split('?')[0];
      }
      return `${productUrl}?section_id=${SECTION_ID_MAP[closestSectionId]}&${params.join('&')}`;
    }

    return `${productUrl}?${params.join('&')}`;
  }

  /**
   * Fetches the updated section.
   * @param {string} requestUrl - The request URL.
   * @param {string} [morphElementSelector] - The selector of the element to be morphed. By default, only the variant picker is morphed.
   */
  fetchUpdatedSection(requestUrl, morphElementSelector) {
    // We use this to abort the previous fetch request if it's still pending.
    this.#abortController?.abort();
    this.#abortController = new AbortController();

    fetch(requestUrl, { signal: this.#abortController.signal })
      .then((response) => response.text())
      .then((responseText) => {
        this.#pendingRequestUrl = undefined;
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        // Defer is only useful for the initial rendering of the page. Remove it here.
        html.querySelector('overflow-list[defer]')?.removeAttribute('defer');

        const textContent = html.querySelector(`variant-picker script[type="application/json"]`)?.textContent;
        if (!textContent) return;

        let newProduct;

        if (morphElementSelector === 'main') {
          this.updateMain(html);
        } else if (morphElementSelector) {
          this.updateElement(html, morphElementSelector);
        } else {
          const { overflowList } = this.refs;
          const wasSwatchesExpanded =
            overflowList instanceof OverflowList && overflowList.getAttribute('disabled') === 'true';

          newProduct = this.updateVariantPicker(html);

          if (wasSwatchesExpanded) {
            const overflowListAfterMorph = overflowList;
            if (overflowListAfterMorph instanceof OverflowList) {
              overflowListAfterMorph.showAll();
            }
          }
        }

        // Dispatch for all paths so product-form-component can reset #variantChangeInProgress
        if (this.selectedOptionId) {
          this.dispatchEvent(
            new VariantUpdateEvent(JSON.parse(textContent), this.selectedOptionId, {
              html,
              productId: this.dataset.productId ?? '',
              newProduct,
            })
          );
        }
      })
      .catch((error) => {
        if (error.name === 'AbortError') {
          console.warn('Fetch aborted by user');
        } else {
          console.error(error);
        }
      });
  }

  /**
   * @typedef {Object} NewProduct
   * @property {string} id
   * @property {string} url
   */

  /**
   * Re-renders the variant picker.
   * @param {Document | Element} newHtml - The new HTML.
   * @returns {NewProduct | undefined} Information about the new product if it has changed, otherwise undefined.
   */
  updateVariantPicker(newHtml) {
    /** @type {NewProduct | undefined} */
    let newProduct;

    const newVariantPickerSource = newHtml.querySelector(this.tagName.toLowerCase());

    if (!newVariantPickerSource) {
      throw new Error('No new variant picker source found');
    }

    // For combined listings, the product might have changed, so update the related data attribute.
    if (newVariantPickerSource instanceof HTMLElement) {
      const newProductId = newVariantPickerSource.dataset.productId;
      const newProductUrl = newVariantPickerSource.dataset.productUrl;

      if (newProductId && newProductUrl && this.dataset.productId !== newProductId) {
        newProduct = { id: newProductId, url: newProductUrl };
      }

      this.dataset.productId = newProductId;
      this.dataset.productUrl = newProductUrl;
    }

    morph(this, newVariantPickerSource, {
      ...MORPH_OPTIONS,
      getNodeKey: (node) => {
        if (!(node instanceof HTMLElement)) return undefined;
        const key = node.dataset.key;
        return key;
      },
    });
    this.initRadiosAndCheckedIndices();
    this.initSizeChart();
    this.updateSizeRecommendation();
    this.updateVariantPickerCss();

    return newProduct;
  }

  updateSizeRecommendation() {
    const banner = this.querySelector('[data-size-rec-banner]');
    if (!banner) return;

    const textEl = banner.querySelector('[data-size-rec-text]');
    if (!textEl) return;

    let selectedSku = '';

    // 1. Try looking up SKU from current selected option values via [data-variant-sku-map]
    const skuMapScript = banner.querySelector('[data-variant-sku-map]');
    if (skuMapScript && skuMapScript.textContent.trim()) {
      try {
        const skuMap = JSON.parse(skuMapScript.textContent);
        const selectedOptions = [];
        const form = this.querySelector('.variant-picker__form');
        if (form) {
          const optionGroups = form.querySelectorAll('fieldset.variant-option, select.variant-option__select, .variant-option__swatch-value[data-testid="variant-option-single-value"]');
          optionGroups.forEach((group) => {
            if (group.tagName === 'FIELDSET') {
              const checked = group.querySelector('input[type="radio"]:checked');
              if (checked) selectedOptions.push(checked.value.trim());
            } else if (group.tagName === 'SELECT') {
              selectedOptions.push(group.value.trim());
            } else {
              selectedOptions.push(group.textContent.trim());
            }
          });
        }
        const optionKey = selectedOptions.join('|||');
        if (optionKey && Object.prototype.hasOwnProperty.call(skuMap, optionKey)) {
          selectedSku = skuMap[optionKey] || '';
        }
      } catch (e) {
        console.error('Error parsing variant SKU map:', e);
      }
    }

    // 2. Fallback to selected variant JSON or data-selected-sku attribute
    if (!selectedSku) {
      const variantScript = this.querySelector('.variant-picker__form > script[type="application/json"]');
      if (variantScript && variantScript.textContent.trim()) {
        try {
          const variantObj = JSON.parse(variantScript.textContent);
          if (variantObj && variantObj.sku) {
            selectedSku = variantObj.sku;
          }
        } catch (e) {
          // ignore
        }
      }
    }

    if (!selectedSku) {
      selectedSku = banner.dataset.selectedSku || '';
    }

    const normalizedSku = String(selectedSku).trim().toUpperCase();
    if (!normalizedSku || !SIZE_RECOMMENDATION_SKUS.has(normalizedSku)) {
      banner.hidden = true;
      return;
    }

    const message = banner.dataset.sizeRecTemplate || 'Please Order One Size Smaller';
    textEl.textContent = message;
    banner.hidden = false;
  }

  updateVariantPickerCss() {
    const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);

    // Batch all reads first across all fieldsets to avoid layout thrashing
    const measurements = fieldsets.map((_, index) => this.#getFieldsetMeasurements(index)).filter((m) => m !== null);

    // Batch all writes after all reads
    for (const measurement of measurements) {
      this.#applyFieldsetMeasurements(measurement);
    }
  }

  /**
   * Re-renders the desired element.
   * @param {Document} newHtml - The new HTML.
   * @param {string} elementSelector - The selector of the element to re-render.
   */
  updateElement(newHtml, elementSelector) {
    const element = this.closest(elementSelector);
    const newElement = newHtml.querySelector(elementSelector);

    if (!element || !newElement) {
      throw new Error(`No new element source found for ${elementSelector}`);
    }

    morph(element, newElement);
  }

  /**
   * Re-renders the entire main content.
   * @param {Document} newHtml - The new HTML.
   */
  updateMain(newHtml) {
    const main = document.querySelector('main');
    const newMain = newHtml.querySelector('main');

    if (!main || !newMain) {
      throw new Error('No new main source found');
    }

    morph(main, newMain);
  }

  /**
   * Gets the selected option.
   * @returns {HTMLInputElement | HTMLOptionElement | undefined} The selected option.
   */
  get selectedOption() {
    const selectedOption = this.querySelector('select option[selected], fieldset input:checked');

    if (!(selectedOption instanceof HTMLInputElement || selectedOption instanceof HTMLOptionElement)) {
      return undefined;
    }

    return selectedOption;
  }

  /**
   * Gets the selected option ID.
   * @returns {string | undefined} The selected option ID.
   */
  get selectedOptionId() {
    const { selectedOption } = this;
    if (!selectedOption) return undefined;
    const { optionValueId } = selectedOption.dataset;

    if (!optionValueId) {
      throw new Error('No option value ID found');
    }

    return optionValueId;
  }

  /**
   * Gets the selected options values.
   * @returns {string[]} The selected options values.
   */
  get selectedOptionsValues() {
    /** @type HTMLElement[] */
    const selectedOptions = Array.from(this.querySelectorAll('select option[selected], fieldset input:checked'));

    return selectedOptions.map((option) => {
      const { optionValueId } = option.dataset;

      if (!optionValueId) throw new Error('No option value ID found');

      return optionValueId;
    });
  }
}

if (!customElements.get('variant-picker')) {
  customElements.define('variant-picker', VariantPicker);
}

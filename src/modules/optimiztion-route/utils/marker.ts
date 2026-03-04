import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function createNumberedIcon(label: string) {
  const html = `
    <div style="width:32px;height:40px;display:flex;flex-direction:column;align-items:center;">
      <div style="
        width:32px;height:32px;background:#CF4747;
        border:2.5px solid white;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,0.3);
        display:flex;align-items:center;justify-content:center;">
        <span style="transform:rotate(45deg);color:white;font-size:11px;
          font-weight:700;line-height:1;font-family:sans-serif;">${label}</span>
      </div>
    </div>`;
  return L.divIcon({
    html,
    className: "",
    iconSize: [32, 40],
    iconAnchor: [16, 40],
  });
}

export function createStartIcon() {
  const html = `
    <div style="width:32px;height:40px;display:flex;align-items:flex-start;justify-content:center;">
      <div style="width:32px;height:32px;background:#456BF2;border:2.5px solid white;
        border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.3);
        display:flex;align-items:center;justify-content:center;">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 2V12M3 2L11 5L3 8" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>`;
  return L.divIcon({
    html,
    className: "",
    iconSize: [32, 40],
    iconAnchor: [16, 40],
  });
}

export function createEndIcon() {
  const html = `
    <div style="width:32px;height:40px;display:flex;align-items:flex-start;justify-content:center;">
      <div style="width:32px;height:32px;background:#22c55e;border:2.5px solid white;
        border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.3);
        display:flex;align-items:center;justify-content:center;">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 2V12M3 2L11 5L3 8" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>`;
  return L.divIcon({
    html,
    className: "",
    iconSize: [32, 40],
    iconAnchor: [16, 40],
  });
}
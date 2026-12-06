// No runtime target text is used as a URL except after checking this deployment's static allowlist.
export function parsePortals(value) {
    if (!Array.isArray(value) || value.length > 500) throw new Error("Invalid portal list");
    const ids = new Set();
    return value.map((item) => {
        if (!item || typeof item.id !== "string" || !/^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/.test(item.id)
            || typeof item.label !== "string" || !item.label.trim() || item.label.length > 80
            || /[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/u.test(item.label) || typeof item.url !== "string") {
            throw new Error("Invalid portal entry");
        }
        const host = item.id + ".crm.froma.ir";
        if (item.url !== "https://" + host + "/" || ids.has(item.id)) {
            throw new Error("Unapproved or duplicate workspace");
        }
        ids.add(item.id);
        return Object.freeze({ id: item.id, label: item.label.trim(), url: item.url, host });
    });
}

async function init() {
    const status = document.querySelector("#portal-status");
    const picker = document.querySelector("#portal-picker");
    const workspace = document.querySelector("#workspace");
    const link = document.querySelector("#portal-link");
    const host = document.querySelector("#workspace-host");
    try {
        const response = await fetch(new URL("./portals.json", import.meta.url), {
            cache: "no-store", credentials: "omit", redirect: "error",
        });
        if (!response.ok) throw new Error("Portal list unavailable");
        const portals = new Map(parsePortals(await response.json()).map((p) => [p.id, p]));
        if (!portals.size) {
            status.textContent = "هنوز فضای سازمانی فعالی در این صفحه ثبت نشده است.";
            return;
        }
        for (const portal of portals.values()) {
            const option = document.createElement("option");
            option.value = portal.id;
            option.textContent = portal.label;
            workspace.append(option);
        }
        picker.hidden = false;
        status.textContent = "فضای کاری سازمان خود را انتخاب کنید.";
        workspace.addEventListener("change", () => {
            const current = portals.get(workspace.value);
            link.hidden = !current;
            host.hidden = !current;
            if (!current) {
                link.removeAttribute("href");
                host.textContent = "";
                return;
            }
            link.href = current.url;
            host.textContent = current.host;
        });
    } catch {
        status.textContent = "فهرست فضاها در دسترس نیست. اگر سازمان شما فعال است، از لینک مستقیمی که دریافت کرده‌اید استفاده کنید.";
    }
}

const academyFragments = new Set(["#home", "#features", "#syllabus", "#funnel", "#pricing", "#faq"]);
if (typeof document !== "undefined") {
    // A server rewrite never sees the fragment. Preserve old Academy share links.
    if (location.pathname === "/" && academyFragments.has(location.hash)) {
        location.replace("https://academy.froma.ir/" + location.search + location.hash);
    } else {
        void init();
    }
}

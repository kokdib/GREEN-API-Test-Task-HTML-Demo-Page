function apiBase() {
    const id = document.getElementById("idInstance").value.trim();
    const token = document.getElementById("apiTokenInstance").value.trim();
    return {
        id,
        token,
        url: `https://api.green-api.com/waInstance${id}`
    };
}

function showResponse(data) {
    document.getElementById("response").value = JSON.stringify(data, null, 2);
}

async function getSettings() {
    const { url, token } = apiBase();
    const res = await fetch(`${url}/getSettings/${token}`);
    showResponse(await res.json());
}

async function getStateInstance() {
    const { url, token } = apiBase();
    const res = await fetch(`${url}/getStateInstance/${token}`);
    showResponse(await res.json());
}

async function sendMessage() {
    const { url, token } = apiBase();
    const phone = document.getElementById("phone").value.trim();
    const text = document.getElementById("message").value.trim();

    const payload = {
        chatId: `${phone}@c.us`,
        message: text
    };

    const res = await fetch(`${url}/sendMessage/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    showResponse(await res.json());
}

function extractFileName(url) {
    try {
        const pathname = new URL(url).pathname;
        const filename = pathname.split("/").pop();

        if (filename && filename.includes(".")) {
            return filename;
        }

        // Если имя не нашли — генерируем
        return `file_${Date.now()}.bin`;

    } catch (e) {
        return `file_${Date.now()}.bin`;
    }
}

async function sendFileByUrl() {
    const { url, token } = apiBase();
    const phone = document.getElementById("filePhone").value.trim();
    const fileUrl = document.getElementById("fileUrl").value.trim();

    const fileName = extractFileName(fileUrl);

    const payload = {
        chatId: `${phone}@c.us`,
        urlFile: fileUrl,
        fileName: fileName
    };

    const res = await fetch(`${url}/sendFileByUrl/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    showResponse(await res.json());
}

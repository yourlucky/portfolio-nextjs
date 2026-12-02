import {ImageResponse} from "next/og";
import {join} from "node:path";
import {readFile} from "node:fs/promises";

export const alt = "Leo Na, Software Engineer";
export const size = {width: 1200, height: 630};
export const contentType = "image/png";

const photoData = await readFile(join(process.cwd(), "public/my_pic.jpg"), "base64");
const photoSrc = `data:image/jpeg;base64,${photoData}`;

export default function OpengraphImage() {
    return new ImageResponse(
        <div
            style={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                height: "100%",
                padding: "0 90px",
                background: "#e6dace",
            }}
        >
            <img src={photoSrc} alt="" width={340} height={340} style={{borderRadius: "50%", objectFit: "cover"}} />
            <div style={{display: "flex", flexDirection: "column", marginLeft: 70}}>
                <div style={{display: "flex", alignItems: "center", fontSize: 104}}>
                    <div style={{width: 40, height: 40, marginRight: 26, background: "#0050ff"}} />
                    Leo Na
                </div>
                <div style={{fontSize: 46, marginTop: 4}}>Software Engineer</div>
                <div style={{fontSize: 30, marginTop: 44, color: "#444444"}}>From Ideas to Impact</div>
                <div style={{fontSize: 26, marginTop: 10, color: "#0050ff"}}>leo-na.com</div>
            </div>
        </div>,
        size,
    );
}

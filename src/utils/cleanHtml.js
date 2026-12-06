import sanitizeHtml from "sanitize-html";

export function cleanHtml(html){
    return sanitizeHtml(html,{
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
        allowedAttributes:{
            a: ["href", "name", "target", "rel"],
            img: ["src", "alt", "width", "height"],
            "*": ["class"],
        },
        allowedSchemes: ["http","https","mailto","tel"],
        allowedSchemesByTag: {img:["http","https"]},
        transformTags:{
            a:sanitizeHtml.simpleTransform("a",{rel:"noopener noreferrer"}),
        }
    })
}
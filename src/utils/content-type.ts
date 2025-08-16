export enum ContentType {
    // Text formats
    JSON = "application/json",
    XML = "application/xml",
    HTML = "text/html",
    PlainText = "text/plain",
    CSS = "text/css",
    CSV = "text/csv",
    
    // Image formats
    JPEG = "image/jpeg",
    PNG = "image/png",
    GIF = "image/gif",
    SVG = "image/svg+xml",
    WEBP = "image/webp",
    BMP = "image/bmp",
    
    // Application formats
    PDF = "application/pdf",
    ZIP = "application/zip",
    GZIP = "application/gzip",
    TAR = "application/x-tar",
    MSWord = "application/msword",
    Excel = "application/vnd.ms-excel",
    PowerPoint = "application/vnd.ms-powerpoint",
    OpenDocumentText = "application/vnd.oasis.opendocument.text",
    
    // JavaScript/Web formats
    JavaScript = "application/javascript",
    WASM = "application/wasm",
    FormData = "multipart/form-data",
    URLEncoded = "application/x-www-form-urlencoded",
    
    // Audio formats
    MP3 = "audio/mpeg",
    OGG = "audio/ogg",
    WAV = "audio/wav",
    
    // Video formats
    MP4 = "video/mp4",
    MPEG = "video/mpeg",
    OGG_VIDEO = "video/ogg",
    WEBM = "video/webm",
    
    // Font formats
    TTF = "font/ttf",
    WOFF = "font/woff",
    WOFF2 = "font/woff2",
    
    // Special API formats
    JSONAPI = "application/vnd.api+json",
    GraphQL = "application/graphql",
    ProblemJSON = "application/problem+json",
    ActivityJSON = "application/activity+json",
    GeoJSON = "application/geo+json"
}
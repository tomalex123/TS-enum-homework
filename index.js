"use strict";
// Перечисление (ENUM) с названием TypesOfMedia, которое включает строчные типы video, audio
var TypesOfMedia;
(function (TypesOfMedia) {
    TypesOfMedia["video"] = "video";
    TypesOfMedia["audio"] = "audio";
})(TypesOfMedia || (TypesOfMedia = {}));
// Перечисление (ENUM) с названием FormatsOfMedia, которое включает строчные видео-форматы: .mp4, .mov, .mkv, .flv, .webM
var FormatsOfMedia;
(function (FormatsOfMedia) {
    FormatsOfMedia["mp4"] = ".mp4";
    FormatsOfMedia["mov"] = ".mov";
    FormatsOfMedia["mkv"] = ".mkv";
    FormatsOfMedia["flv"] = ".flv";
    FormatsOfMedia["webM"] = ".webM";
})(FormatsOfMedia || (FormatsOfMedia = {}));
function playMedia({ name, type, format, subtitles, marks } = {
    name: "John Wick",
    type: "audio",
    format: ".flv",
    subtitles: "undefined type of subtitles",
    marks: undefined,
}) {
    let marksLog;
    // Создать функционал, что если marks - это массив, то "сложить" все эелементы в одну строку и поместить в marksLog
    // Если это строка, то просто поместить её в marksLog
    // Если что-то другое - то marksLog = "Unsupported type of marks"
    // Не допускайте any!
    if (Array.isArray(marks)) {
        marksLog = marks.join(", ");
    }
    else if (typeof marks === "string") {
        marksLog = marks;
    }
    else {
        marksLog = "Unsupported type of marks";
    }
    console.log(`Media ${name}${format} is ${type}
    Marks: ${marksLog}
    Subtitles: ${subtitles ?? "none"}`);
    // помните что это за оператор ??
    return "Media started";
}
playMedia({
    name: "WoW",
    format: FormatsOfMedia.mp4,
    type: TypesOfMedia.video,
    subtitles: "hmhmhm hmhmhm doh",
    marks: ["4:30", "5:40"],
});
playMedia({
    name: "Unknown",
    format: FormatsOfMedia.mkv,
    type: TypesOfMedia.video,
    subtitles: undefined,
    marks: 12345,
}); // here marks is of unsupported type
playMedia(); // here all default values will be used

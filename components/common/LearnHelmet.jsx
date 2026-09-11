// Only the helmet crosses the headline. Keep the learner's face unobscured.
export default function LearnHelmet() {
  return <svg className="heroBanner__foreground heroBanner__helmet" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><clipPath id="learn-helmet"><path d="M992 343C985 321 996 299 1019 292C1046 284 1070 294 1082 315C1089 327 1092 341 1086 349C1062 360 1023 359 997 352Z" /></clipPath></defs>
    <image href="/img/editorial/learn-lesson.webp" width="1536" height="1024" clipPath="url(#learn-helmet)" />
  </svg>;
}

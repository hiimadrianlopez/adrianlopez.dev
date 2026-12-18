/* Resaltado de SQL de las lecciones DE101 (mismo código que la práctica) */
(function () {
  'use strict';
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* ---------------- resaltado SQL ---------------- */
  var KW = new Set(('SELECT FROM WHERE GROUP BY HAVING ORDER LIMIT OFFSET JOIN LEFT RIGHT FULL OUTER INNER CROSS LATERAL ON AND OR NOT IN IS NULL AS WITH DISTINCT UNION ALL EXISTS CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CONFLICT DO NOTHING RETURNING EXCLUDED CREATE TABLE INDEX USING EXTENSION IF PRIMARY KEY REFERENCES CHECK EXCLUDE DEFAULT BEGIN COMMIT ROLLBACK ISOLATION LEVEL SERIALIZABLE REPEATABLE READ COMMITTED UNCOMMITTED ONLY DEFERRABLE FOR TRANSACTION SNAPSHOT VACUUM FULL ANALYZE VERBOSE BUFFERS EXPLAIN ALTER PARTITION OVER ROWS RANGE BETWEEN UNBOUNDED PRECEDING FOLLOWING CURRENT ROW WINDOW GROUPING SETS ROLLUP CUBE DESC ASC TRUE FALSE INTERVAL MERGE DROP DETACH CONCURRENTLY REINDEX LIKE ILIKE SIMILAR TO INTERSECT EXCEPT FILTER WITHIN UNIQUE DATE TIMESTAMP BOTH').split(' '));
  var FN = new Set(('SUM AVG COUNT MIN MAX ROW_NUMBER RANK DENSE_RANK LAG LEAD FIRST_VALUE LAST_VALUE NTILE PERCENT_RANK CUME_DIST COALESCE NULLIF DATE_TRUNC ARRAY TRIM LTRIM RTRIM LOWER UPPER INITCAP REPLACE REGEXP_REPLACE LENGTH LEFT RIGHT SUBSTRING POSITION SPLIT_PART CONCAT CAST TO_DATE TO_CHAR TO_TIMESTAMP EXTRACT DATE_PART AGE NOW ROUND MODE PERCENTILE_CONT STRING_AGG').split(' '));
  var TY = new Set(('bigint integer int text jsonb json numeric boolean date timestamptz tstzrange char bigserial serial varchar').split(' '));
  function hl(src) {
    var re = /(--[^\n]*)|('(?:[^']|'')*')|(:[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      var tok = m[0], cls = '';
      if (m[1]) cls = 'c'; else if (m[2]) cls = 's'; else if (m[3]) cls = 'p'; else if (m[4]) cls = 'n';
      else {
        var nextParen = /^\s*\(/.test(src.slice(re.lastIndex));
        if (tok === tok.toUpperCase() && FN.has(tok) && (!KW.has(tok) || nextParen)) cls = 'f';
        else if (tok === tok.toUpperCase() && KW.has(tok)) cls = 'k';
        else if (TY.has(tok)) cls = 't';
        else if (nextParen && /^[a-z_]+$/.test(tok)) cls = 'f';
      }
      out += cls ? '<span class="tk-' + cls + '">' + esc(tok) + '</span>' : esc(tok);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  function hlAll(root) { $$('pre.code[data-lang="sql"] code', root).forEach(function (c) { if (!c.dataset.hl) { c.innerHTML = hl(c.textContent); c.dataset.hl = '1'; } }); }
  hlAll(document);
})();

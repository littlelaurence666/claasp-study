/* Local, presentation-only Python / shell highlighting. Source text stays intact. */
(()=>{
 const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const keywords=new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield case match'.split(' '));
 const builtins=new Set('abs all any bool bytes dict enumerate filter float hex int len list map max min next object open print range reversed round set sorted str sum super tuple type zip self cls'.split(' '));
 const shellWords=new Set('if then else elif fi for in do done while case esac export source sudo cd mkdir docker git python python3 sage pip echo printf test bash sh'.split(' '));
 window.CLAASP_CODE_COLOR=function(source,language){
  const shell=/^(bash|sh|shell)$/i.test(language);
  if(!shell&&!/^(python|py|sage|sagemath)$/i.test(language))return escape(source);
  const pattern=shell
   ? /#[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'[^']*'|\$\{[^}\n]*\}|\$[\w?@#]+|--?[a-zA-Z][\w-]*|\b\d+(?:\.\d+)?\b|[a-zA-Z_][\w-]*|&&|\|\||[|;><=()[\]{}]/g
   : /(?:\b[frbu]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*')|#[^\n]*|\b(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d[\d_]*)?)\b|[a-zA-Z_]\w*|\*\*|\/\/|==|!=|<=|>=|<<|>>|[-+*/%&|^~<>=:.,()[\]{}@]/g;
  let html='',end=0,previous='';
  for(const match of source.matchAll(pattern)){
   const text=match[0],start=match.index;html+=escape(source.slice(end,start));let kind='';
   if(text.startsWith('#'))kind='comment';
   else if(/^(?:[frbu]{0,2})?["']/i.test(text))kind='string';
   else if(/^\d/.test(text))kind='number';
   else if(shell&&text.startsWith('$'))kind='variable';
   else if(shell&&text.startsWith('-'))kind='parameter';
   else if(shell?shellWords.has(text):keywords.has(text))kind='keyword';
   else if(!shell&&builtins.has(text))kind='builtin';
   else if(!shell&&previous==='class')kind='type';
   else if(!shell&&(previous==='def'||/^\s*\(/.test(source.slice(start+text.length))))kind='function';
   else if(/^[^\w]/.test(text))kind='punctuation';
   html+=kind?'<span class="code-token code-'+kind+'">'+escape(text)+'</span>':escape(text);
   end=start+text.length;if(kind!=='comment')previous=text;
  }
  return html+escape(source.slice(end));
 };
})();

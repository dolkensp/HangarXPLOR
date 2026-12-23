
var HangarXPLOR = HangarXPLOR || {};
HangarXPLOR._searchTerm = HangarXPLOR._searchTerm || '';
HangarXPLOR._suggestion = HangarXPLOR._suggestion || '';

// Search a list, based on the specified search term
HangarXPLOR.Search = function(list, term)
{
  HangarXPLOR._searchTerm = term;
  
  if(term.trim().length < 2 || list.length === 0) {
    HangarXPLOR._suggestion = '';
    return list;
  }
  
  var fuse = new Fuse(list, {
    tokenize: true,
    matchAllTokens: true,
    includeScore: true,
    threshold: 0.3,
    location: 0,
    distance: 100,
    maxPatternLength: 32,
    minMatchCharLength: 3,
    // ship_name keeps nicknamed ships findable by model: their sortName only has the nickname
    keys: [ "sortName", "ship_name" ]});
  
  var modified = fuse.search(term);
  
  modified = modified.map(function(e) { e.item.similarityScore = e.score; return e.item; });
  
  HangarXPLOR._suggestion = modified.length > 0 ? modified[0].sortName : '';
  
  return modified;
}

HangarXPLOR.SearchSuggestion = function(list, term) {
  var index = HangarXPLOR._suggestion.toLowerCase().indexOf(term.toLowerCase());

  // Fuzzy matches (typos, model names of nicknamed ships) don't contain the term, so there is nothing to complete
  if (index === -1) return term;

  return term + HangarXPLOR._suggestion.substr(index + term.length);
}

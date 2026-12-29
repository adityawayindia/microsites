  function translated(key) {
    const lookup = value => window.micrositeLanguage?.message?.('myths',value) ?? value;
    const direct = lookup(key);
    if (direct !== key) return direct;
    // The widget adds punctuation and live counts outside the source strings.
    const topic = key.match(/^(\d+ · )(.+)$/);
    if (topic) return topic[1] + lookup(topic[2]);
    const quoted = key.match(/^“(.+)”$/);
    if (quoted) return '“' + lookup(quoted[1]) + '”';
    const rank = key.match(/^(Preview rank|Vote rank)( .+)$/);
    if (rank) return lookup(rank[1]) + rank[2];
    const number = key.match(/^Myth (\d+)(?:: (.+)| of (\d+)(?:\. (.+))?)$/);
    if (number) {
      const label = lookup('Myth') + ' ' + number[1];
      if (number[2]) return label + ': ' + lookup(number[2]);
      return label + ' ' + lookup('of') + ' ' + number[3] + (number[4] ? '. ' + lookup(number[4]) : '');
    }
    return key;
  }

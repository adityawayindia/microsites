    // The widget adds counts, titles and punctuation after rendering a card.
    const card = key.match(/^(Answer to myth|Myth) (\d+)(?: of (\d+))?([:.]) (.+)$/u);
    if (card) {
      const count = card[3] ? ' ' + lookup('of') + ' ' + card[3] : '';
      return lookup(card[1]) + ' ' + card[2] + count + card[4] + ' ' + lookup(card[5]);
    }
    const vote = key.match(/^(.*? · )([\d,]+) (upvotes?)$/u);
    if (vote) return vote[1] + vote[2] + ' ' + lookup(vote[3]);
    const community = key.match(/^(Remove upvote|Upvote topic)( · [\d,]+)$/u);
    if (community) return lookup(community[1]) + community[2];

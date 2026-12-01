import { sql } from 'drizzle-orm';
import { check, index, integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Genuine shared votes. A browser token is hashed before storage; it is not a
// verified-person identifier and must never be described as one.
export const mythVotes=sqliteTable('myth_votes',{
  topicId:text('topic_id').notNull(),
  voterKey:text('voter_key').notNull(),
  createdAt:text('created_at').notNull(),
},table=>[
  primaryKey({columns:[table.topicId,table.voterKey]}),
  index('myth_votes_actor').on(table.voterKey),
]);

export const mythSubmissions=sqliteTable('myth_submissions',{
  id:text('id').primaryKey(),
  ownerKey:text('owner_key').notNull(),
  claim:text('claim').notNull(),
  context:text('context').notNull().default(''),
  wantsReply:integer('wants_reply').notNull().default(0),
  consentPublic:integer('consent_public').notNull().default(0),
  status:text('status').notNull().default('received'),
  publicTitle:text('public_title'),
  answerJson:text('answer_json'),
  reviewedBy:text('reviewed_by'),
  reviewerName:text('reviewer_name'),
  reviewedAt:text('reviewed_at'),
  createdAt:text('created_at').notNull(),
  updatedAt:text('updated_at').notNull(),
},table=>[
  check('myth_submissions_status_check',sql`${table.status} IN ('received','candidate','published','closed','rejected')`),
  index('myth_submissions_owner').on(table.ownerKey,table.createdAt),
  index('myth_submissions_status').on(table.status,table.createdAt),
]);

export const mythMessages=sqliteTable('myth_messages',{
  id:text('id').primaryKey(),
  submissionId:text('submission_id').notNull().references(()=>mythSubmissions.id,{onDelete:'cascade'}),
  senderKey:text('sender_key').notNull(),
  senderRole:text('sender_role').notNull(),
  body:text('body').notNull(),
  createdAt:text('created_at').notNull(),
},table=>[
  check('myth_messages_role_check',sql`${table.senderRole} IN ('user','team','reviewer')`),
  index('myth_messages_ticket').on(table.submissionId,table.createdAt),
]);

export const mythRateWindows=sqliteTable('myth_rate_windows',{
  scope:text('scope').notNull(),
  actorKey:text('actor_key').notNull(),
  windowStart:integer('window_start').notNull(),
  hits:integer('hits').notNull(),
},table=>[primaryKey({columns:[table.scope,table.actorKey,table.windowStart]})]);

export const mythReviewAudit=sqliteTable('myth_review_audit',{
  id:text('id').primaryKey(),
  submissionId:text('submission_id').notNull().references(()=>mythSubmissions.id),
  actorKey:text('actor_key').notNull(),
  action:text('action').notNull(),
  createdAt:text('created_at').notNull(),
});

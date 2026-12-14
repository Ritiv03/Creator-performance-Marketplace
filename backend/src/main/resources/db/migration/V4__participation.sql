ALTER TABLE campaign_participations ADD COLUMN origin VARCHAR(16) NOT NULL DEFAULT 'APPLICATION', ADD COLUMN accepted_at TIMESTAMP NULL, ADD COLUMN currency CHAR(3) NOT NULL DEFAULT 'INR';
CREATE TABLE participation_deliverables (
 participation_id BIGINT NOT NULL, deliverable_id BIGINT NOT NULL,
 platform VARCHAR(40) NOT NULL, content_type VARCHAR(80) NOT NULL,
 quantity INT NOT NULL, due_date DATE NOT NULL,
 PRIMARY KEY(participation_id,deliverable_id), FOREIGN KEY(participation_id) REFERENCES campaign_participations(id)
);

CREATE TABLE campaigns (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, brand_id BIGINT NOT NULL,
 title VARCHAR(160) NOT NULL, brief VARCHAR(5000) NOT NULL,
 currency CHAR(3) NOT NULL, budget_minor BIGINT NOT NULL CHECK (budget_minor > 0),
 reward_minor BIGINT NOT NULL CHECK (reward_minor > 0),
 status VARCHAR(24) NOT NULL DEFAULT 'DRAFT', created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (brand_id) REFERENCES brand_profiles(user_id), INDEX (brand_id,status), INDEX(status,id)
);
CREATE TABLE campaign_deliverables (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, campaign_id BIGINT NOT NULL,
 platform VARCHAR(40) NOT NULL, content_type VARCHAR(80) NOT NULL,
 quantity INT NOT NULL CHECK(quantity > 0), due_date DATE NOT NULL,
 FOREIGN KEY (campaign_id) REFERENCES campaigns(id)
);
CREATE TABLE campaign_participations (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, campaign_id BIGINT NOT NULL, creator_id BIGINT NOT NULL,
 status VARCHAR(24) NOT NULL, reward_minor BIGINT NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(campaign_id,creator_id), FOREIGN KEY(campaign_id) REFERENCES campaigns(id), FOREIGN KEY(creator_id) REFERENCES creator_profiles(user_id)
);

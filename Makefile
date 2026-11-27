ACCOUNT=unifist
IMAGE=presentations
VERSION?=$(shell cat VERSION)
DECK?=sample
PORT?=3030
TTY=$(shell if tty -s; then echo "-it"; fi)
VOLUMES=-v ${PWD}/theme:/opt/service/theme \
		-v ${PWD}/decks:/opt/service/decks \
		-v ${PWD}/test:/opt/service/test \
		-v ${PWD}/dist:/opt/service/dist \
		-v ${PWD}/package.json:/opt/service/package.json \
		-v ${PWD}/package-lock.json:/opt/service/package-lock.json \
		-v ${PWD}/tsconfig.json:/opt/service/tsconfig.json \
		-v ${PWD}/eslint.config.js:/opt/service/eslint.config.js \
		-v ${PWD}/vitest.config.ts:/opt/service/vitest.config.ts

.PHONY: build shell test lint dist serve stop clean tag untag help
.DEFAULT_GOAL := help

build: ## Builds the docker image
	docker build . -t $(ACCOUNT)/$(IMAGE):$(VERSION)

shell: ## Opens a shell in the container
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) sh

test: ## Runs the tests with coverage
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) npm run test

lint: ## Runs the typecheck and eslint
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) npm run lint

dist: ## Builds every deck into dist/
	mkdir -p dist
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) npm run dist

serve: ## Serves a deck on PORT (DECK=sample, PORT=3030)
	-@docker rm -f $(IMAGE) >/dev/null 2>&1
	docker run --rm --init --name $(IMAGE) $(TTY) $(VOLUMES) -p 127.0.0.1:$(PORT):3030 $(ACCOUNT)/$(IMAGE):$(VERSION) npm run serve -- decks/$(DECK)/slides.md

stop: ## Stops the served deck
	-docker rm -f $(IMAGE)

clean: ## Removes dist
	rm -rf dist

tag: ## Tags the version and pushes the tag
	git rev-parse -q --verify refs/tags/$(VERSION) || git tag -a $(VERSION) -m "Version $(VERSION)"
	git push origin --tags

untag: ## Removes the version's tag
	-git tag -d $(VERSION)
	git push origin ":refs/tags/$(VERSION)"

help: ## Lists the targets
	@awk -F ':.*## ' '/^[a-z-]+:.*## /{printf "%-16s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

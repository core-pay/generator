<script lang="ts">
</script>
<svelte:head>
	<title>Terms of Service</title>
</svelte:head>
<div class="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
	<div class="overflow-hidden">
		<div class="px-4 py-5 sm:p-6">
			<h1 class="text-3xl font-bold mb-2 text-center">Terms & Conditions</h1>
			<p class="text-sm mb-8 text-center text-slate-500 dark:text-slate-400">
				Terms of Service
			</p>

			<div class="max-w-none space-y-6">
				<ol class="list-decimal pl-5 space-y-6">
					<li>
						<h2 class="text-xl font-bold">Introduction</h2>
						<p>
							These Terms & Conditions (hereinafter the “Terms”) govern your access to and
							use of the CorePay application, software, APIs, documentation and related services
							(collectively, the “Service”). By accessing or using the Service, you agree to be
							legally bound by these Terms. If you do not agree, you should discontinue the use
							of the Service.
						</p>
						<p>
							If you use the Service on behalf of a business or other entity, you represent and
							warrant that you have authority to bind that entity to these Terms.
						</p>
						<p>
							We may amend these Terms at any time. Amendments will be effective 14 (fourteen)
							days after the modified terms and conditions have been posted on the Service
							Provider’s website, except for amendments that relate to new features or are made
							for legal reasons, which will become effective immediately. If You do not agree to
							such modified terms, you should discontinue your use of the Service.
						</p>
						<p>The name of the company offering the Service is not disclosed for security reasons.</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Definitions</h2>
						<p>For purposes of these Terms:</p>
						<ul class="list-disc pl-5">
							<li>
								“CorePay”, “we”, “us”, “our”, “Service Provider” means the operator of the
								CorePay Service.
							</li>
							<li>
								“Merchant” means any person or entity that generates, publishes, or embeds
								CorePay payment links or embeds to receive payments.
							</li>
							<li>
								“Payer” means any person that follows a CorePay payment link or an embed to
								complete a payment with a Provider.
							</li>
							<li>
								“Provider” means a third-party payment provider, exchange, or integration
								configured and made available through CorePay.
							</li>
							<li>
								“Payment Link” means a CorePay request that redirects a Payer to a Provider’s
								payment entry URL.
							</li>
							<li>
								“Payment ID” means the unique identifier generated for a redirect/payment flow
								and used for reconciliation and (where enabled) webhook delivery.
							</li>
							<li>
								“Webhook” means a Merchant-specified URL that may receive signed payment status
								data after the Provider reports a payment result to CorePay.
							</li>
						</ul>
					</li>

					<li>
						<h2 class="text-xl font-bold">The Service</h2>
						<p>
							CorePay is a payment orchestration platform and a technical integration layer that:
						</p>
						<ul class="list-disc pl-5">
							<li>sends payers to configured Providers via Payment Links;</li>
							<li>
								can store a Merchant’s webhook URL (and optional associated data) per Payment
								Link; and
							</li>
							<li>
								exposes small JSON APIs for provider listings, health checks, and
								server-to-server data relay.
							</li>
						</ul>
						<p>
							CorePay also provides a payment embed generator that produces a static HTML+CSS
							snippet (no JavaScript).
						</p>
						<p>
							CorePay is not a bank, exchange, broker, custodian, payment institution, or money
							transmitter by virtue of providing this technical Service. Providers and other
							third parties remain responsible for their own regulated services and obligations.
						</p>
						<p>
							CorePay is not at any given stage a custodian or receives, holds or pays funds on
							behalf of the Merchant, Payer or Provider.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Eligibility</h2>
						<p>
							You must be able to enter into a third party legally binding contract in your
							jurisdiction to use the Service.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Payment Links, Redirects, and Provider Services</h2>
						<h3 class="font-semibold">Redirect-only gateway</h3>
						<p>
							A Payment Link request to CorePay validates and normalizes parameters, resolves the
							Provider and payee, then redirects the Payer’s browser to the Provider’s payment
							URL. CorePay does not guarantee that a Provider will accept, execute, or complete
							any payment.
						</p>
						<h3 class="font-semibold">Provider responsibility</h3>
						<p>
							Providers control the payer experience and the underlying payment flow after
							redirection. Any disputes about funds movement, settlement, delays, reversals,
							fees charged by a Provider, or Provider account actions are between the
							Payer/Merchant and the Provider.
						</p>
						<h3 class="font-semibold">Accuracy of inputs</h3>
						<p>
							You are solely responsible for the correctness of all Payment Link/Embed parameters
							you submit (including but not limited to receiver identifiers, currency/asset,
							amount, deadlines, and any other fields). Invalid or incorrect parameters may
							cause rejection, misdirection, delay, or failed payment.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Webhooks, Signatures, and Reconciliation</h2>
						<h3 class="font-semibold">Webhook storage and delivery model</h3>
						<p>
							If a Merchant supplies a webhook URL on a request, CorePay may store that webhook
							URL and optional link data keyed to the Payment ID, and will not forward the
							webhook URL or link data to the Provider on the redirect. Delivery occurs later
							after the Provider reports payment state to CorePay.
						</p>
						<h3 class="font-semibold">Provider-to-CorePay reporting</h3>
						<p>
							Providers report payment state server-to-server to CorePay with required fields
							(including Payment ID, amount, currency, status, and sender/receiver identifiers).
						</p>
						<h3 class="font-semibold">Signed webhooks</h3>
						<p>
							Where enabled, CorePay signs the webhook body and delivers it to the stored webhook
							URL. Webhook bodies are signed using a JOSE. Published verification keys are made
							available via CorePay’s well-known signing keys endpoint.
						</p>
						<h3 class="font-semibold">Your obligations (Merchants)</h3>
						<p>You are solely responsible for:</p>
						<ul class="list-disc pl-5">
							<li>securely operating and maintaining your webhook endpoint;</li>
							<li>verifying webhook signatures using the published keys;</li>
							<li>treating Payment IDs as reconciliation identifiers; and</li>
							<li>not relying on unsigned/unauthenticated requests as proof of payment.</li>
						</ul>
						<h3 class="font-semibold">No guarantee of webhook delivery</h3>
						<p>
							Webhook delivery depends on multiple factors including Provider reporting, network
							reachability, DNS, and your server availability. CorePay may retry delivery (where
							configured), but does not guarantee delivery or timing.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Provider Integrations</h2>
						<p>
							If you apply to become a Provider, you agree to meet CorePay’s orchestration and
							integration requirements (including using the Payment ID variable end-to-end and
							reporting settlement state to CorePay) and to comply with any additional
							onboarding, technical, security, compliance, and operational requirements we
							communicate to you.
						</p>
						<p>
							We may approve, refuse, suspend, delist, or disable Providers (or any Provider
							endpoints) at our discretion, including for security, reliability, compliance, or
							ecosystem integrity reasons.
						</p>
						<p>
							If you intend to receive a fiat currency but you select a digitised asset as the
							payment method, you acknowledge that the relevant Provider may be unable to settle
							the payout in the selected fiat currency in its “native” form and may instead
							settle the payout in a Provider-supported equivalent (for example, a stable asset
							or other digitised representation of the relevant fiat currency). In such cases,
							you may receive the Provider-supported equivalent instead of the fiat currency you
							intended to receive. Any determination of the equivalent, supported asset
							availability, conversion method, exchange rates, spreads, rounding, timing, and
							related fees are determined and applied solely by the Provider under its own terms
							and policies and are outside of CorePay’s control.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">REST APIs and Rate Limits</h2>
						<p>
							CorePay may expose JSON APIs (including provider listings and server-to-server
							reporting) and may apply rate limits, access controls, validation rules, or other
							technical safeguards. You must not attempt to bypass these safeguards or use the
							APIs in a way that disrupts, degrades, or threatens the Service.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Acceptable use</h2>
						<p>You must use the Service lawfully and must not (and must not help others to):</p>
						<ul class="list-disc pl-5">
							<li>violate any law, regulation, sanctions requirement, or third-party right;</li>
							<li>interfere with or disrupt the Service, its security, or its infrastructure;</li>
							<li>
								introduce malware, spam, or abusive traffic (including scraping/botting beyond
								normal use);
							</li>
							<li>attempt unauthorized access to non-public systems or data;</li>
							<li>
								reverse engineer, decompile, or attempt to derive source code or protocols
								except to the extent permitted by mandatory law;
							</li>
							<li>
								use the Service to mislead payers or merchants, including phishing-like payment
								flows or misrepresentation of receivers.
							</li>
						</ul>
						<p>
							We may investigate suspected misuse and take action including restricting traffic,
							disabling links, suspending access, or reporting unlawful activity where required.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Fees</h2>
						<p>
							CorePay does not charge any fees for use of the Service. However, when we redirect
							you to a third-party Provider to complete a payment, CorePay uses a Provider
							referral or affiliate link with each Provider. Any fees, spreads, commissions,
							network fees, or other charges that apply to a transaction are determined and
							charged solely by the relevant Provider, and/or the applicable payment rail in
							accordance with the Provider’s own terms and policies. CorePay does not control
							Provider fees and does not receive or process your payment credentials.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Privacy</h2>
						<p>Your use of the Service is also subject to the CorePay Privacy Policy.</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Suspension and Termination</h2>
						<p>
							CorePay does not maintain user accounts and does not control Provider account
							decisions. In practice, access to payment functionality may be restricted or made
							unavailable where a third-party Provider blocks, refuses, suspends, or otherwise
							restricts your access or the processing of a payment flow. Certain provisions of
							these Terms survive termination (including intellectual property, disclaimers,
							limitation of liability, and indemnification).
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Intellectual Property</h2>
						<p>
							You acknowledge and agree that the Services are the property of CorePay. Subject to
							your compliance with these Terms, CorePay grants you a limited right to access
							and/or use the Services. The right to access and/or use the Services is a
							non-exclusive, non-transferable, revocable, limited licence, and it is subject to
							the limitations and obligations contained herein. Nothing in these Terms gives you
							any licence (other than as set out in this section), right to use the IP of
							CorePay, title, or ownership of, in, or to any of the Services.
						</p>
						<p>
							You acknowledge and agree that CorePay retains all rights, title, and interest in
							and to all copyrights, trademarks, trade secrets, patents, and any other
							proprietary rights in the Services, the software and application programming
							interfaces (APIs) comprising the Services, and all content therein.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Warranty Disclaimer</h2>
						<p>
							Unless expressly stated otherwise in these Terms, our Services are provided on an
							“as is” and “as available” basis. We expressly disclaim and you waive all
							warranties of any kind, whether express or implied, including, without limitation,
							implied warranties of merchantability, fitness for a particular purpose, title, and
							non-infringement concerning our Services, including the information, content, and
							materials contained therein.
						</p>
						<p>
							You acknowledge that information submitted to or processed through our Services
							(including Payment Link parameters, webhook configuration data, and related
							technical records) may become lost, corrupted, delayed, temporarily unavailable, or
							fail to transmit due to various causes, including software failures, protocol
							changes by third-party providers, internet outages, force majeure events,
							scheduled or unscheduled maintenance, DDoS attacks, or other causes either within
							or outside our control. You are solely responsible for maintaining any backups and
							duplicate copies of any data you submit to or rely upon through the Services. Usage
							of the Service does not guarantee any execution or successful provision of the
							Service.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Limitation of Liability</h2>
						<p>
							To the fullest extent permitted by applicable law, in no event will CorePay, its
							officers, shareholders, employees, agents, directors, subsidiaries, affiliates,
							successors, assigns, suppliers, or licensors be liable for any loss or damages,
							including without limitation, direct, indirect, special, consequential, exemplary,
							or punitive loss or damages, arising from or related to your use of the Service,
							whether in an action of contract, tort, or otherwise, and regardless of whether
							such damages were foreseeable and whether or not CorePay was advised of the
							possibility of such damages.
						</p>
						<p>
							Without limiting the generality of the foregoing, CorePay takes no responsibility
							for and will not be liable for any financial or other loss or damages arising from
							or related to the use of the Service, including, without limitation, any of the
							following:
						</p>
						<ul class="list-disc pl-5">
							<li>loss of or inability to access the Service;</li>
							<li>technical failure, malfunction, interruption, delay, or shutdown;</li>
							<li>server failure, hacks, cyberattacks, or unavailability;</li>
							<li>data loss, corrupted data, or failed delivery of requests or webhooks;</li>
							<li>
								failures, delays, reversals, chargebacks, disputes, fees, or any other
								action/inaction of any third-party Provider or payment service used in
								connection with a payment flow;
							</li>
							<li>
								incorrectly constructed requests, incorrect parameters, or misdirected payments
								caused by user-provided information;
							</li>
							<li>“phishing” or other websites masquerading as CorePay, including cybercrime;</li>
							<li>loss of business or goodwill.</li>
						</ul>
						<p>
							Nothing in these Terms excludes or limits any liability that cannot be excluded or
							limited under applicable law.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Indemnification</h2>
						<p>
							To the fullest extent permitted under applicable laws, you agree to hold harmless
							and indemnify CorePay, its officers, shareholders, employees, agents, directors,
							subsidiaries, affiliates, successors, assigns, suppliers, and licensors from and
							against all third-party claims and all liabilities, damages, assessments, losses,
							costs, or expenses (including reasonable attorney fees) resulting from or arising
							out of:
						</p>
						<ul class="list-disc pl-5">
							<li>
								your alleged or actual breach of these Terms, including, without limitation,
								your representations and warranties;
							</li>
							<li>your alleged or actual use or misuse of the Services;</li>
							<li>
								your Payment Links, embeds, API usage, webhook endpoints, or any
								data/instructions you submit through the Services (including claims arising from
								incorrect receiver identifiers, amounts, currencies, or other parameters you
								provide); and/or
							</li>
							<li>
								your alleged or actual infringement or violation of any laws or of the rights of
								a third party;
							</li>
							<li>your links, embeds, webhook endpoints, or the content you supply through the Service;</li>
							<li>your violation of any applicable law or third-party rights;</li>
							<li>disputes between you and any Provider, payer, customer, or third party.</li>
						</ul>
					</li>

					<li>
						<h2 class="text-xl font-bold">Force Majeure</h2>
						<p>CorePay shall not be held responsible for:</p>
						<ul class="list-disc pl-5">
							<li>
								any inaccuracies, errors, delays, or omissions in any information, or in the
								transmission or delivery of any information or Services; and
							</li>
							<li>
								any loss or damage arising from events beyond CorePay’s control, including, but
								not limited to, natural disasters (such as floods, extraordinary weather
								conditions, or earthquakes), acts of God, fires, wars, insurrections, riots,
								labour disputes, accidents, actions of government, communication failures, power
								outages, equipment or software malfunctions, internet outages, DDoS attacks, or
								any other cause beyond CorePay’s control (each, a “Force Majeure Event”).
							</li>
						</ul>
						<p>
							In the event of a Force Majeure Event, our obligations affected by the event shall
							be suspended for the duration of the Force Majeure Event and for a reasonable
							period thereafter to allow us to resume performance. CorePay will use commercially
							reasonable efforts to mitigate the effects of the Force Majeure Event and to resume
							performance as soon as reasonably practicable.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Contact and Queries</h2>
						<p>
							If you have questions, concerns or requests regarding these Terms, please contact
							us at <a href="mailto:support@corepay.money">support@corepay.money</a>.
						</p>
					</li>
				</ol>

				<p class="text-sm mt-8 text-right">
					Last Updated: <span>June 3, 2026</span>
				</p>
			</div>
		</div>
	</div>
</div>

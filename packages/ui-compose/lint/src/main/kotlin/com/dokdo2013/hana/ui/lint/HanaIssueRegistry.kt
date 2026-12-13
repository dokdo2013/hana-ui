package com.dokdo2013.hana.ui.lint

import com.android.tools.lint.client.api.IssueRegistry
import com.android.tools.lint.client.api.Vendor
import com.android.tools.lint.detector.api.CURRENT_API
import com.android.tools.lint.detector.api.Issue

@Suppress("unused")
class HanaIssueRegistry : IssueRegistry() {
    override val issues: List<Issue> = listOf(
        HanaHardcodedColorDetector.ISSUE,
        HanaHardcodedSpacingDetector.ISSUE,
        HanaHardcodedFontSizeDetector.ISSUE,
        HanaRawMaterialDetector.ISSUE,
    )

    override val api: Int = CURRENT_API
    override val minApi: Int = 14

    override val vendor: Vendor = Vendor(
        vendorName = "Hana UI",
        identifier = "com.dokdo2013.hana:hana-ui-lint",
        feedbackUrl = "https://github.com/dokdo2013/hana-ui/issues",
    )
}

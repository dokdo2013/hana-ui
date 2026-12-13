import XCTest
import SwiftUI
import HanaUI

@MainActor
final class HanaMobileTests: XCTestCase {
    private struct CarouselSlide: Identifiable {
        let id: String
        let title: String
    }

    func testOTPMathNormalize() {
        XCTAssertEqual(HOTPMath.normalize("123456", length: 6), "123456")
        XCTAssertEqual(HOTPMath.normalize("12-34 56", length: 6), "123456")
        XCTAssertEqual(HOTPMath.normalize("abc123456789", length: 6), "123456")
        XCTAssertEqual(HOTPMath.normalize("12", length: 6), "12")
        XCTAssertEqual(HOTPMath.normalize("١٢٣45", length: 6), "45")
        XCTAssertEqual(HOTPMath.normalize("1234", length: 0), "")
        XCTAssertEqual(HOTPMath.normalize("1234", length: -2), "")
    }

    func testSwipeActionsInstantiates() {
        let items = [
            HSwipeActionItem(title: "Pin", icon: .star, tone: .accent) {},
            HSwipeActionItem(id: "del", title: "Delete", icon: .delete, destructive: true) {},
        ]
        XCTAssertEqual(items[0].id, "Pin")
        XCTAssertEqual(items[1].id, "del")
        XCTAssertTrue(items[1].destructive)

        let view = Text("Row")
            .hanaSwipeActions(edge: .trailing, allowsFullSwipe: true, actions: items)
        XCTAssertNotNil(view)
    }

    func testBottomActionBarInstantiates() {
        let simple = HBottomActionBar(
            primaryTitle: "Continue",
            primaryAction: {},
            secondaryTitle: "Skip",
            secondaryAction: {}
        )
        XCTAssertNotNil(simple)

        let withAccessory = HBottomActionBar(
            primaryTitle: "Pay",
            primaryLoading: true,
            primaryIcon: .lock,
            primaryAction: {}
        ) {
            Text("Total: $12.00")
        }
        XCTAssertNotNil(withAccessory)

        let pinned = ScrollView {
            Text("Content")
        }
        .hanaBottomActionBar {
            simple
        }
        XCTAssertNotNil(pinned)
    }

    func testLargeHeaderInstantiates() {
        let standalone = HLargeHeader("Inbox", subtitle: "3 unread")
        XCTAssertNotNil(standalone)

        let standaloneTrailing = HLargeHeader("Settings") {
            HIconButton(icon: .settings, label: "Settings") {}
        }
        XCTAssertNotNil(standaloneTrailing)

        let modified = Text("Body")
            .hanaLargeHeader("Profile", subtitle: "Account") {
                HIconButton(icon: .edit, label: "Edit") {}
            }
        XCTAssertNotNil(modified)

        let modifiedSimple = Text("Body")
            .hanaLargeHeader("Home")
        XCTAssertNotNil(modifiedSimple)
    }

    func testDateAndTimePickersInstantiate() {
        let now = Date()
        let range = now.addingTimeInterval(-3600)...now.addingTimeInterval(3600)

        for style in HDatePickerStyleOption.allCases {
            let picker = HDatePicker(
                label: "Date",
                selection: .constant(now),
                in: range,
                displayedComponents: .date,
                style: style,
                description: "Select a date",
                required: true
            )
            XCTAssertNotNil(picker)
        }

        let timePicker = HTimePicker(
            label: "Reminder",
            selection: .constant(now),
            style: .compact,
            error: "Required"
        )
        XCTAssertNotNil(timePicker)
    }

    func testOTPInputInstantiates() {
        let otp = HOTPInput(
            code: .constant("123"),
            length: 6,
            label: "One-time code",
            description: "Check SMS",
            masked: true,
            onComplete: { _ in }
        )
        XCTAssertNotNil(otp)

        let otpError = HOTPInput(
            code: .constant("9999"),
            length: 4,
            error: "Invalid code",
            disabled: true
        )
        XCTAssertNotNil(otpError)
    }

    func testKeyboardAccessoryBarInstantiates() {
        let bar = HKeyboardAccessoryBar(
            doneLabel: "Done",
            onPrevious: {},
            onNext: {},
            onDone: {}
        )
        XCTAssertNotNil(bar)

        let attached = TextField("Name", text: .constant(""))
            .hanaKeyboardAccessory(doneLabel: "Done", onPrevious: {}, onNext: {}, onDone: {})
        XCTAssertNotNil(attached)
    }

    func testCarouselInstantiates() {
        let slides = [
            CarouselSlide(id: "1", title: "First"),
            CarouselSlide(id: "2", title: "Second"),
            CarouselSlide(id: "3", title: "Third"),
        ]
        let carousel = HCarousel(slides, spacing: 0, showIndicators: true) { slide in
            Text(slide.title)
        }
        XCTAssertNotNil(carousel)

        let noDots = HCarousel(slides, showIndicators: false) { slide in
            Text(slide.title)
        }
        XCTAssertNotNil(noDots)

        let spaced = HCarousel(slides, spacing: 12, showIndicators: true) { slide in
            Text(slide.title)
        }
        XCTAssertNotNil(spaced)
    }

    func testPermissionPromptInstantiates() {
        for status in HPermissionStatus.allCases {
            let prompt = HPermissionPrompt(
                icon: .bell,
                title: "Notifications",
                description: "Stay updated on replies.",
                status: status,
                dismissLabel: "Not now",
                onRequest: {},
                onOpenSettings: {},
                onDismiss: {}
            )
            XCTAssertNotNil(prompt)
        }
    }

    func testPermissionPromptDeniedDoesNotInvokeRequest() {
        XCTAssertEqual(
            HPermissionPrompt.resolvePrimaryAction(
                status: .denied,
                hasCustomOpenSettings: true,
                supportsSystemSettingsURL: false
            ),
            .openCustomSettings
        )
        XCTAssertEqual(
            HPermissionPrompt.resolvePrimaryAction(
                status: .denied,
                hasCustomOpenSettings: false,
                supportsSystemSettingsURL: true
            ),
            .openSystemSettings
        )
        XCTAssertEqual(
            HPermissionPrompt.resolvePrimaryAction(
                status: .denied,
                hasCustomOpenSettings: false,
                supportsSystemSettingsURL: false
            ),
            .none
        )

        var requestCount = 0
        var settingsCount = 0
        HPermissionPrompt.performPrimaryAction(
            status: .denied,
            onRequest: { requestCount += 1 },
            onOpenSettings: nil,
            openSystemSettings: nil
        )
        XCTAssertEqual(requestCount, 0)

        HPermissionPrompt.performPrimaryAction(
            status: .denied,
            onRequest: { requestCount += 1 },
            onOpenSettings: { settingsCount += 1 },
            openSystemSettings: nil
        )
        XCTAssertEqual(requestCount, 0)
        XCTAssertEqual(settingsCount, 1)

        HPermissionPrompt.performPrimaryAction(
            status: .notDetermined,
            onRequest: { requestCount += 1 },
            onOpenSettings: nil
        )
        XCTAssertEqual(requestCount, 1)
    }

    func testShareActionInstantiates() {
        let urlShare = HShareAction(
            "Share Link",
            item: URL(string: "https://example.com")!,
            subject: "Hana UI",
            message: "Check this out",
            variant: .primary,
            shape: .pill
        )
        XCTAssertNotNil(urlShare)

        let textShare = HShareAction(
            "Copy & Share",
            item: "Hello from Hana",
            variant: .outline,
            block: true
        )
        XCTAssertNotNil(textShare)
    }

    func testActionSheetConfirmationDialogMode() {
        let items = [
            HActionSheetItem(title: "Archive", icon: .folder) {},
            HActionSheetItem(title: "Delete", icon: .delete, destructive: true) {},
        ]
        let sheetMode = HActionSheet(
            isOpen: .constant(false),
            title: "Options",
            message: "Choose an action",
            items: items
        )
        XCTAssertNotNil(sheetMode)

        let dialogMode = HActionSheet(
            isOpen: .constant(false),
            title: "Confirm",
            message: "This cannot be undone",
            items: items,
            cancelLabel: "Keep",
            style: .nativeConfirmationDialog
        )
        XCTAssertNotNil(dialogMode)

        let anchoredModifier = Button("Actions") {}
            .hanaActionSheet(
                isOpen: .constant(false),
                title: "Confirm",
                message: "Anchored to trigger",
                items: items,
                cancelLabel: "Keep"
            )
        XCTAssertNotNil(anchoredModifier)
    }
}

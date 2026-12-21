import XCTest
#if SWIFT_PACKAGE
@testable import IntercomPlugin
#else
@testable import Plugin
#endif

final class IntercomTests: XCTestCase {
    func testCompanyMapping() throws {
        let plugin = IntercomPlugin()
        XCTAssertNil(plugin.constructCompany(nil))

        let company = try XCTUnwrap(plugin.constructCompany([
            "companyId": "example",
            "name": "Example Company",
            "createdAt": 1_700_000_000.0
        ]))
        XCTAssertEqual(company.companyId, "example")
        XCTAssertEqual(company.name, "Example Company")
        XCTAssertEqual(company.createdAt, Date(timeIntervalSince1970: 1_700_000_000))
    }
}

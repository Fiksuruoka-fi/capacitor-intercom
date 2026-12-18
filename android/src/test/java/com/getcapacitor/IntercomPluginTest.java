package com.getcapacitor;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;

import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.community.intercom.IntercomPlugin;
import java.util.List;
import org.junit.Test;

public class IntercomPluginTest {

    @Test
    public void authenticationMethodsAreExposedToTheBridge() throws NoSuchMethodException {
        var plugin = IntercomPlugin.class;
        assertEquals("Intercom", plugin.getAnnotation(CapacitorPlugin.class).name());

        for (String name : List.of("setUserHash", "setUserJwt", "loginIdentifiedUser", "loginUnidentifiedUser", "logout")) {
            var method = plugin.getMethod(name, PluginCall.class);
            assertNotNull(name, method.getAnnotation(PluginMethod.class));
        }
    }
}

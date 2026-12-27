             JavaScript Application
                       |
                       v
                  Node.js APIs
                       |
             +---------+---------+
             |                   |
             v                   v
          V8 Engine           C++ Bindings
             |                   |
             |                   v
             |                 Libuv
             |                   |
             |          +--------+--------+
             |          |                 |
             |          v                 v
             |      Event Loop        Thread Pool
             |          |                 |
             +----------+-----------------+
                        |
                        v
                  OS / Network

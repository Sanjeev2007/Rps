#include <iostream>
using namespace std;

int fibonacci(int n);

int main()
{
    int x;
    int sum =0;
    cin >> x;

    int result =fibonacci(n);
    cout << result;

    return 0;

}

int fibonacci(int n)
{
    if(n==0){
        return 0;
    }
    if(n==1){
        return 1;
    }

    return fibonacci(n-2)+fibonacci(n-1);
}
